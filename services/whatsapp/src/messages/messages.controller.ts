import {
    BadRequestException,
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Req,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { SendMessageDto } from './dto/send-message.dto';
import { MessagesService } from './messages.service';

@Controller('whatsapp')
export class MessagesController {
    constructor(private readonly messagesService: MessagesService) {}

    @Get('conversations')
    listConversations(
        @Req() request: FastifyRequest,
        @Query('limit') limit?: string,
        @Query('cursor') cursor?: string,
        @Query('search') search?: string,
    ) {
        return this.messagesService.listConversations(
            this.getTenantId(request),
            limit,
            cursor,
            search,
        );
    }

    @Patch('conversations/:conversationId/assignment')
    assignConversation(
        @Param('conversationId') conversationId: string,
        @Body() body: { assignedUserId: string | null },
        @Req() request: FastifyRequest,
    ) {
        if (
            !body ||
            !Object.prototype.hasOwnProperty.call(body, 'assignedUserId') ||
            (
                body.assignedUserId !== null &&
                typeof body.assignedUserId !== 'string'
            )
        ) {
            throw new BadRequestException(
                'assignedUserId must be a user ID or null',
            );
        }

        return this.messagesService.assignConversation(
            this.getTenantId(request),
            conversationId,
            body.assignedUserId,
        );
    }

    @Get('conversations/:conversationId/messages')
    listMessages(
        @Param('conversationId') conversationId: string,
        @Req() request: FastifyRequest,
        @Query('limit') limit?: string,
        @Query('cursor') cursor?: string,
    ) {
        return this.messagesService.listMessages(
            this.getTenantId(request),
            conversationId,
            limit,
            cursor,
        );
    }

    @Patch('conversations/:conversationId/read')
    markConversationRead(
        @Param('conversationId') conversationId: string,
        @Req() request: FastifyRequest,
    ) {
        return this.messagesService.markConversationRead(
            this.getTenantId(request),
            conversationId,
        );
    }

    @Patch('conversations/:conversationId/status')
    updateConversationStatus(
        @Param('conversationId') conversationId: string,
        @Body() body: { status: 'OPEN' | 'CLOSED' },
        @Req() request: FastifyRequest,
    ) {
        if (
            !body ||
            (body.status !== 'OPEN' && body.status !== 'CLOSED')
        ) {
            throw new BadRequestException(
                'Status must be OPEN or CLOSED',
            );
        }

        return this.messagesService.updateConversationStatus(
            this.getTenantId(request),
            conversationId,
            body.status,
        );
    }

    @Post('messages/send')
    send(
        @Body() dto: SendMessageDto,
        @Req() request: FastifyRequest,
    ) {
        return this.messagesService.send(
            dto,
            this.getTenantId(request),
        );
    }

    private getTenantId(request: FastifyRequest): string {
        const tenantId = request.headers['x-tenant-id'];

        if (typeof tenantId !== 'string' || !tenantId.trim()) {
            throw new BadRequestException(
                'Select a workspace before accessing WhatsApp conversations',
            );
        }

        return tenantId.trim();
    }
}