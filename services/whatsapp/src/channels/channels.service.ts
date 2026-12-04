import {
    BadGatewayException,
    BadRequestException,
    Injectable,
    Logger,
    HttpException,
    ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createCipheriv, randomBytes } from 'node:crypto';
import { ConnectChannelDto } from './dto/connect-channel.dto';

@Injectable()
export class ChannelsService {
    private readonly logger = new Logger(ChannelsService.name);

    constructor(private readonly config: ConfigService) {}

    async connect(dto: ConnectChannelDto, tenantId: string) {
        if (!tenantId) throw new BadRequestException('Select a workspace before connecting WhatsApp');

        const appId = this.config.get<string>('META_APP_ID');
        const appSecret = this.config.get<string>('META_APP_SECRET');
        const version = this.config.get<string>('META_GRAPH_API_VERSION', 'v23.0');
        if (!appId || !appSecret) throw new ServiceUnavailableException('Meta application is not configured');

        const tokenUrl = new URL(`https://graph.facebook.com/${version}/oauth/access_token`);
        tokenUrl.searchParams.set('client_id', appId);
        tokenUrl.searchParams.set('client_secret', appSecret);
        tokenUrl.searchParams.set('code', dto.code);

        let tokenResponse: Response;
        try {
            tokenResponse = await fetch(tokenUrl);
        } catch (error) {
            this.logger.error('Meta authorization-code exchange failed', error);
            throw new BadGatewayException('Unable to complete WhatsApp authorization with Meta');
        }

        const tokenData = await tokenResponse.json() as { access_token?: string; error?: { message?: string } };
        if (!tokenResponse.ok || !tokenData.access_token) {
            this.logger.warn(`Meta token exchange rejected: ${tokenData.error?.message ?? tokenResponse.status}`);
            throw new BadRequestException('Meta could not authorize this WhatsApp account');
        }

        const phoneUrl = new URL(`https://graph.facebook.com/${version}/${encodeURIComponent(dto.wabaId)}/phone_numbers`);
        phoneUrl.searchParams.set('fields', 'id,display_phone_number,verified_name');
        let phoneResponse: Response;
        try {
            phoneResponse = await fetch(phoneUrl, {
                headers: { authorization: `Bearer ${tokenData.access_token}` },
            });
        } catch (error) {
            this.logger.error('Unable to verify WhatsApp phone number with Meta', error);
            throw new BadGatewayException('Unable to verify the WhatsApp phone number');
        }

        const phoneData = await phoneResponse.json() as {
            data?: Array<{ id: string; display_phone_number?: string; verified_name?: string }>;
        };
        if (!phoneResponse.ok) throw new BadRequestException('Meta did not allow access to the selected WhatsApp Business Account');

        const phone = phoneData.data?.find((item) => item.id === dto.phoneNumberId);
        if (!phone) throw new BadRequestException('The selected phone number does not belong to the authorized WhatsApp Business Account');

        const encryptedToken = this.encryptToken(tokenData.access_token);
        return this.postToDatabase('/internal/whatsapp/channels', {
            tenantId,
            wabaId: dto.wabaId,
            phoneNumberId: phone.id,
            displayPhoneNumber: phone.display_phone_number,
            verifiedName: phone.verified_name,
            accessTokenEncrypted: encryptedToken,
        });
    }

    async list(tenantId: string) {
        if (!tenantId) throw new BadRequestException('Select a workspace');
        return this.postToDatabase('/internal/whatsapp/channels/list', { tenantId });
    }

    private encryptToken(token: string): string {
        const configuredKey = this.config.get<string>('WHATSAPP_TOKEN_ENCRYPTION_KEY') ?? '';
        const key = Buffer.from(configuredKey, 'base64');
        if (key.length !== 32) throw new ServiceUnavailableException('WhatsApp token encryption key must be a 32-byte base64 value');
        const iv = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', key, iv);
        const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();
        return `v1:${iv.toString('base64')}:${tag.toString('base64')}:${encrypted.toString('base64')}`;
    }

    private async postToDatabase(path: string, payload: Record<string, unknown>) {
        const baseUrl = this.config.get<string>('DB_SERVICE_URL');
        const key = this.config.get<string>('INTERNAL_SERVICE_KEY');
        if (!baseUrl || !key) throw new ServiceUnavailableException('Database integration is not configured');
        let response: Response;
        try {
            response = await fetch(`${baseUrl.replace(/\/+$/, '')}${path}`, {
                method: 'POST',
                headers: { 'content-type': 'application/json', 'x-internal-service-key': key },
                body: JSON.stringify(payload),
            });
        } catch (error) {
            this.logger.error('Unable to reach the database service', error);
            throw new ServiceUnavailableException('WhatsApp channel storage is unavailable');
        }
        const result = await response.json().catch(() => null);
        if (!response.ok) {
            const status = [400, 403, 404, 409].includes(response.status)
                ? response.status
                : 503;
            throw new HttpException(
                (result as { message?: string } | null)?.message ?? 'WhatsApp channel could not be saved',
                status,
            );
        }
        return result;
    }
}
