import {
    Injectable,
    Logger,
    ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, timingSafeEqual } from 'node:crypto';

@Injectable()
export class WebhooksService {
    private readonly logger = new Logger(WebhooksService.name);

    constructor(private readonly config: ConfigService) {}

    verifyWebhook(mode: string, token: string, challenge: string): boolean {
        return mode === 'subscribe' &&
            Boolean(challenge) &&
            this.safeEqual(token ?? '', this.config.get<string>('META_WEBHOOK_VERIFY_TOKEN') ?? '');
    }

    verifySignature(rawBody: Buffer, signature: string): boolean {
        const match = /^sha256=([a-f0-9]{64})$/i.exec(signature);
        if (!match) return false;

        const expected = createHmac(
            'sha256',
            this.config.get<string>('META_APP_SECRET') ?? '',
        ).update(rawBody).digest();
        const supplied = Buffer.from(match[1], 'hex');
        return supplied.length === expected.length && timingSafeEqual(supplied, expected);
    }

    async processWebhook(payload: Record<string, any>): Promise<void> {
        if (!payload || payload.object !== 'whatsapp_business_account' || !Array.isArray(payload.entry)) {
            this.logger.warn('Ignored unsupported Meta webhook payload');
            return;
        }

        for (const entry of payload.entry) {
            for (const change of entry.changes ?? []) {
                if (change.field !== 'messages') continue;
                const value = change.value ?? {};
                const phoneNumberId = value.metadata?.phone_number_id;
                if (typeof phoneNumberId !== 'string' || !phoneNumberId) continue;

                for (const status of value.statuses ?? []) {
                    await this.updateStatus({
                        providerMessageId: status.id,
                        status: status.status,
                        timestamp: status.timestamp,
                        errorCode: status.errors?.[0]?.code ? String(status.errors[0].code) : undefined,
                        rawPayload: { status, metadata: value.metadata },
                    });
                }

                for (const message of value.messages ?? []) {
                    const messageType = String(message.type ?? 'unknown').toUpperCase();
                    const text = message.type === 'text' ? message.text?.body : undefined;
                    const media = message[message.type] ?? {};
                    await this.persistInbound({
                        phoneNumberId,
                        providerMessageId: message.id,
                        from: message.from,
                        timestamp: message.timestamp,
                        messageType,
                        text,
                        mediaId: media.id,
                        mediaMimeType: media.mime_type,
                        rawPayload: { message, metadata: value.metadata },
                    });
                }
            }
        }
    }

    private async updateStatus(status: Record<string, unknown>): Promise<void> {
        await this.postToDatabase('/internal/whatsapp/messages/status', status);
    }

    private async persistInbound(message: Record<string, unknown>): Promise<void> {
        await this.postToDatabase('/internal/whatsapp/messages/inbound', message);
    }

    private async postToDatabase(path: string, payload: Record<string, unknown>): Promise<void> {
        const baseUrl = this.config.get<string>('DB_SERVICE_URL');
        const key = this.config.get<string>('INTERNAL_SERVICE_KEY');
        if (!baseUrl || !key) throw new ServiceUnavailableException('Database integration is not configured');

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
            this.logger.error(`Unable to persist WhatsApp webhook data at ${path}`, error);
            throw new ServiceUnavailableException('Unable to persist WhatsApp webhook data');
        }

        if (!response.ok) {
            const details = await response.text();
            this.logger.error(`DB service rejected WhatsApp webhook data (${response.status}): ${details}`);
            throw new ServiceUnavailableException('WhatsApp webhook data could not be persisted');
        }
    }

    private safeEqual(left: string, right: string): boolean {
        const a = Buffer.from(left);
        const b = Buffer.from(right);
        return a.length === b.length && timingSafeEqual(a, b);
    }
}
