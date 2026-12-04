import {
    BadGatewayException,
    BadRequestException,
    HttpException,
    Injectable,
    Logger,
    ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createDecipheriv } from 'node:crypto';
import { SendMessageDto } from './dto/send-message.dto';

interface MessageContext {
    conversationId: string;
    recipient: string;
    phoneNumberId: string;
    accessTokenEncrypted: string;
}

@Injectable()
export class MessagesService {
    private readonly logger = new Logger(MessagesService.name);

    constructor(private readonly config: ConfigService) {}

    async listConversations(
        tenantId: string,
        limitValue?: string,
        cursor?: string,
        search?: string,
    ) {
        this.validateTenantId(tenantId);

        return this.postToDatabase('/internal/whatsapp/conversations/list', {
            tenantId,
            limit: this.parseLimit(limitValue, 20),
            cursor: this.validateCursor(cursor),
            search: search?.trim() || undefined,
        });
    }

    async assignConversation(
        tenantId: string,
        conversationId: string,
        assignedUserId: string | null,
    ) {
        this.validateTenantId(tenantId);
        this.validateConversationId(conversationId);

        if (
            assignedUserId !== null &&
            (
                typeof assignedUserId !== 'string' ||
                assignedUserId.length > 128
            )
        ) {
            throw new BadRequestException('Invalid assigned user ID');
        }

        return this.postToDatabase(
            '/internal/whatsapp/conversations/assignment',
            {
                tenantId,
                conversationId,
                assignedUserId,
            },
        );
    }

    async updateConversationStatus(
        tenantId: string,
        conversationId: string,
        status: 'OPEN' | 'CLOSED',
    ) {
        this.validateTenantId(tenantId);
        this.validateConversationId(conversationId);

        if (status !== 'OPEN' && status !== 'CLOSED') {
            throw new BadRequestException('Invalid conversation status');
        }

        return this.postToDatabase(
            '/internal/whatsapp/conversations/status',
            {
                tenantId,
                conversationId,
                status,
            },
        );
    }

    async listMessages(
        tenantId: string,
        conversationId: string,
        limitValue?: string,
        cursor?: string,
    ) {
        this.validateTenantId(tenantId);
        this.validateConversationId(conversationId);

        return this.postToDatabase('/internal/whatsapp/messages/list', {
            tenantId,
            conversationId,
            limit: this.parseLimit(limitValue, 50),
            cursor: this.validateCursor(cursor),
        });
    }

    async markConversationRead(
        tenantId: string,
        conversationId: string,
    ) {
        this.validateTenantId(tenantId);
        this.validateConversationId(conversationId);

        return this.postToDatabase('/internal/whatsapp/conversations/read', {
            tenantId,
            conversationId,
        });
    }

    private validateTenantId(tenantId: string) {
        if (!tenantId?.trim() || tenantId.length > 128) {
            throw new BadRequestException('A valid workspace is required');
        }
    }

    private validateConversationId(conversationId: string) {
        if (!conversationId?.trim() || conversationId.length > 128) {
            throw new BadRequestException('A valid conversation ID is required');
        }
    }

    private parseLimit(value: string | undefined, defaultValue: number) {
        if (value === undefined) {
            return defaultValue;
        }

        const limit = Number(value);

        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            throw new BadRequestException('Limit must be between 1 and 100');
        }

        return limit;
    }

    private validateCursor(cursor?: string) {
        if (cursor === undefined || cursor === '') {
            return undefined;
        }

        if (cursor.length > 128) {
            throw new BadRequestException('Invalid pagination cursor');
        }

        return cursor;
    }

    async send(dto: SendMessageDto, tenantId: string) {
        if (!tenantId) {
            throw new BadRequestException('Select a workspace before sending a message');
        }

        const context = await this.postToDatabase<MessageContext>(
            '/internal/whatsapp/messages/context',
            {
                tenantId,
                conversationId: dto.conversationId,
            },
        );

        if (!context.recipient) {
            throw new BadRequestException('The customer does not have a valid WhatsApp number');
        }

        const accessToken = this.decryptToken(context.accessTokenEncrypted);
        const version = this.config.get<string>('META_GRAPH_API_VERSION', 'v23.0');

        let response: Response;

        try {
            response = await fetch(
                `https://graph.facebook.com/${version}/${encodeURIComponent(context.phoneNumberId)}/messages`,
                {
                    method: 'POST',
                    headers: {
                        authorization: `Bearer ${accessToken}`,
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify({
                        messaging_product: 'whatsapp',
                        recipient_type: 'individual',
                        to: context.recipient,
                        type: 'text',
                        text: {
                            preview_url: false,
                            body: dto.text,
                        },
                    }),
                },
            );
        } catch (error) {
            this.logger.error('Unable to reach Meta WhatsApp API', error);

            await this.persistFailure(tenantId, dto, 'META_CONNECTION_ERROR');

            throw new BadGatewayException('Unable to reach WhatsApp. The message was not sent.');
        }

        const result = await response.json().catch(() => null) as {
            messages?: Array<{ id?: string }>;
            error?: {
                code?: number;
                message?: string;
            };
        } | null;

        const providerMessageId = result?.messages?.[0]?.id;

        if (!response.ok || !providerMessageId) {
            const errorCode = result?.error?.code?.toString() ?? 'META_SEND_FAILED';

            await this.persistFailure(
                tenantId,
                dto,
                errorCode,
                result as Record<string, unknown> | null,
            );

            this.logger.warn(
                `Meta rejected outbound WhatsApp message: ${result?.error?.message ?? response.status}`,
            );

            throw new BadRequestException(
                result?.error?.message ?? 'Meta could not send the WhatsApp message',
            );
        }

        const saved = await this.postToDatabase(
            '/internal/whatsapp/messages/outbound',
            {
                tenantId,
                conversationId: dto.conversationId,
                providerMessageId,
                text: dto.text,
                status: 'SENT',
                rawPayload: result,
            },
        );

        return {
            accepted: true,
            providerMessageId,
            message: saved.message,
        };
    }

    private async persistFailure(
        tenantId: string,
        dto: SendMessageDto,
        errorCode: string,
        rawPayload?: Record<string, unknown> | null,
    ) {
        try {
            await this.postToDatabase('/internal/whatsapp/messages/outbound', {
                tenantId,
                conversationId: dto.conversationId,
                text: dto.text,
                status: 'FAILED',
                errorCode,
                rawPayload: rawPayload ?? undefined,
            });
        } catch (error) {
            this.logger.error('Unable to persist failed WhatsApp message', error);
        }
    }

    private decryptToken(encryptedToken: string): string {
        const configuredKey = this.config.get<string>('WHATSAPP_TOKEN_ENCRYPTION_KEY') ?? '';
        const key = Buffer.from(configuredKey, 'base64');

        if (key.length !== 32) {
            throw new ServiceUnavailableException(
                'WhatsApp token encryption key must be a 32-byte base64 value',
            );
        }

        const [version, ivValue, tagValue, encryptedValue] = encryptedToken.split(':');

        if (version !== 'v1' || !ivValue || !tagValue || !encryptedValue) {
            throw new ServiceUnavailableException('Stored WhatsApp access token is invalid');
        }

        try {
            const decipher = createDecipheriv(
                'aes-256-gcm',
                key,
                Buffer.from(ivValue, 'base64'),
            );

            decipher.setAuthTag(Buffer.from(tagValue, 'base64'));

            return Buffer.concat([
                decipher.update(Buffer.from(encryptedValue, 'base64')),
                decipher.final(),
            ]).toString('utf8');
        } catch {
            throw new ServiceUnavailableException(
                'Unable to decrypt the stored WhatsApp access token',
            );
        }
    }

    private async postToDatabase<T = any>(
        path: string,
        payload: Record<string, unknown>,
    ): Promise<T> {
        const baseUrl = this.config.get<string>('DB_SERVICE_URL');
        const key = this.config.get<string>('INTERNAL_SERVICE_KEY');

        if (!baseUrl || !key) {
            throw new ServiceUnavailableException('Database integration is not configured');
        }

        let response: Response;

        try {
            response = await fetch(`${baseUrl.replace(/\/+$/, '')}${path}`, {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                    'x-internal-service-key': key,
                },
                body: JSON.stringify(payload),
            });
        } catch (error) {
            this.logger.error('Unable to reach the database service', error);
            throw new ServiceUnavailableException('WhatsApp message storage is unavailable');
        }

        const result = await response.json().catch(() => null);

        if (!response.ok) {
            const status = [400, 403, 404, 409].includes(response.status)
                ? response.status
                : 503;

            throw new HttpException(
                (result as { message?: string } | null)?.message
                    ?? 'WhatsApp message operation failed',
                status,
            );
        }

        return result as T;
    }
}