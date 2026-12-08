import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { InternalServiceGuard } from '../common/guards/internal-service.guard';
import { RecordInboundMessageDto } from './dto/record-inbound-message.dto';
import { UpdateMessageStatusDto } from './dto/update-message-status.dto';
import { ConnectChannelDto } from './dto/connect-channel.dto';
import { ListChannelsDto } from './dto/list-channels.dto';
import { GetMessageContextDto } from './dto/get-message-context.dto';
import { RecordOutboundMessageDto } from './dto/record-outbound-message.dto';
import { ListConversationsDto } from './dto/list-conversations.dto';
import { ListMessagesDto } from './dto/list-messages.dto';
import { MarkConversationReadDto } from './dto/mark-conversation-read.dto';
import { AssignConversationDto } from './dto/assign-conversation.dto';
import { UpdateConversationStatusDto } from './dto/update-conversation-status.dto';
import { CreateChannelOnboardingDto } from './dto/create-channel-onboarding.dto';
import { UpdateChannelOnboardingDto } from './dto/update-channel-onboarding.dto';
import { WhatsAppService } from './whatsapp.service';

@Controller('internal/whatsapp')
@UseGuards(InternalServiceGuard)
export class WhatsAppController {
    constructor(private readonly whatsappService: WhatsAppService) {}

    
    @Post('channels')
    connectChannel(@Body() dto: ConnectChannelDto) {
        return this.whatsappService.connectChannel(dto);
    }

    @Post('channels/onboarding')
    createChannelOnboarding(@Body() dto: CreateChannelOnboardingDto) {
        return this.whatsappService.createChannelOnboarding(dto);
    }

    @Post('channels/onboarding/update')
    updateChannelOnboarding(@Body() dto: UpdateChannelOnboardingDto) {
        return this.whatsappService.updateChannelOnboarding(dto);
    }

    @Post('channels/list')
    listChannels(@Body() dto: ListChannelsDto) {
        return this.whatsappService.listChannels(dto.tenantId);
    }

    @Get('channels/phone-number/:phoneNumberId')
    getChannel(@Param('phoneNumberId') phoneNumberId: string) {
        return this.whatsappService.getChannel(phoneNumberId);
    }

    @Post('conversations/status')
    updateConversationStatus(@Body() dto: UpdateConversationStatusDto) {
        return this.whatsappService.updateConversationStatus(dto);
    }

    @Post('messages/status')
    updateMessageStatus(@Body() dto: UpdateMessageStatusDto) {
        return this.whatsappService.updateMessageStatus(dto);
    }

    @Post('messages/inbound')
    recordInboundMessage(@Body() dto: RecordInboundMessageDto) {
        return this.whatsappService.recordInboundMessage(dto);
    }

    @Post('messages/context')
    getMessageContext(@Body() dto: GetMessageContextDto) {
        return this.whatsappService.getMessageContext(dto);
    }

    @Post('messages/outbound')
    recordOutboundMessage(@Body() dto: RecordOutboundMessageDto) {
        return this.whatsappService.recordOutboundMessage(dto);
    }

    @Post('conversations/assignment')
    assignConversation(@Body() dto: AssignConversationDto) {
        return this.whatsappService.assignConversation(dto);
    }
    
    @Post('conversations/list')
    listConversations(@Body() dto: ListConversationsDto) {
        return this.whatsappService.listConversations(dto);
    }

    @Post('messages/list')
    listMessages(@Body() dto: ListMessagesDto) {
        return this.whatsappService.listMessages(dto);
    }

    @Post('conversations/read')
    markConversationRead(@Body() dto: MarkConversationReadDto) {
        return this.whatsappService.markConversationRead(dto);
    }
}
