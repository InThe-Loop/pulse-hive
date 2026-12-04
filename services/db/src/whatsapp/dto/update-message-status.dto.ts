import { IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateMessageStatusDto {
    @IsString()
    @MaxLength(128)
    providerMessageId!: string;

    @IsString()
    @MaxLength(16)
    status!: string;

    @IsOptional()
    @IsString()
    timestamp?: string;

    @IsOptional()
    @IsString()
    errorCode?: string;

    @IsObject()
    rawPayload!: Record<string, unknown>;
}
