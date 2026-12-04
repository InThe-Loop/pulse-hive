import {
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Query,
    RawBodyRequest,
    Req,
    Res,
} from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';
import { WebhooksService } from './webhooks.service';

@Controller('whatsapp/webhooks/meta')
export class WebhooksController {
    constructor(private readonly webhooksService: WebhooksService) {}

    @Get()
    verify(
        @Query('hub.mode') mode: string,
        @Query('hub.verify_token') token: string,
        @Query('hub.challenge') challenge: string,
        @Res() reply: FastifyReply,
    ) {
        const result = this.webhooksService.verifyWebhook(mode, token, challenge);
        return reply.code(result ? HttpStatus.OK : HttpStatus.FORBIDDEN).send(
            result ? challenge : 'Webhook verification failed',
        );
    }

    @Post()
    @HttpCode(HttpStatus.OK)
    async receive(
        @Req() request: RawBodyRequest<FastifyRequest>,
        @Res() reply: FastifyReply,
    ) {
        const signature = request.headers['x-hub-signature-256'];
        const rawBody = request.rawBody;

        if (!rawBody || typeof signature !== 'string' ||
            !this.webhooksService.verifySignature(rawBody, signature)) {
            return reply.code(HttpStatus.UNAUTHORIZED).send({
                statusCode: HttpStatus.UNAUTHORIZED,
                message: 'Invalid webhook signature',
            });
        }

        await this.webhooksService.processWebhook(request.body as Record<string, any>);
        return reply.send({ received: true });
    }
}
