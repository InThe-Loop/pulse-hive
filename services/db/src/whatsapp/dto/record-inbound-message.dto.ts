import { IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class RecordInboundMessageDto {
    @IsString()
    @MaxLength(64)
    phoneNumberId!: string;

    @IsString()
    @MaxLength(128)
    providerMessageId!: string;

    @IsString()
    @MaxLength(32)
    from!: string;

    @IsString()
    @MaxLength(32)
    timestamp!: string;

    @IsString()
    @MaxLength(32)
    messageType!: string;

    @IsOptional()
    @IsString()
    text?: string;

    @IsOptional()
    @IsString()
    mediaId?: string;

    @IsOptional()
    @IsString()
    mediaMimeType?: string;

    @IsObject()
    rawPayload!: Record<string, unknown>;
}
