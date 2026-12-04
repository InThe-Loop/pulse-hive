import { IsIn, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class RecordOutboundMessageDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;

    @IsOptional()
    @IsString()
    @MaxLength(128)
    providerMessageId?: string;

    @IsString()
    @MaxLength(4096)
    text!: string;

    @IsIn(['SENT', 'FAILED'])
    status!: 'SENT' | 'FAILED';

    @IsOptional()
    @IsString()
    @MaxLength(64)
    errorCode?: string;

    @IsOptional()
    @IsObject()
    rawPayload?: Record<string, unknown>;
}