import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateChannelOnboardingDto {
    @IsString() @MaxLength(128) onboardingSessionId!: string;

    @IsOptional() @IsString() @MaxLength(128) wabaId?: string;
    @IsOptional() @IsString() @MaxLength(128) phoneNumberId?: string;
    @IsOptional() @IsString() @MaxLength(64) displayPhoneNumber?: string;
    @IsOptional() @IsString() @MaxLength(255) verifiedName?: string;
    @IsOptional() @IsString() @MaxLength(4096) accessTokenEncrypted?: string;

    @IsOptional()
    @IsIn([
        'PENDING_AUTHORIZATION',
        'AUTHENTICATED',
        'PENDING_PROVISIONING',
        'PENDING_PAYMENT',
        'CONNECTED',
        'DISCONNECTED',
        'ERROR',
    ])
    status?: string;

    @IsOptional()
    @IsIn(['UNKNOWN', 'PENDING_CUSTOMER_ACTION', 'CUSTOMER_CONFIRMED', 'VERIFIED'])
    metaPaymentStatus?: string;

    @IsOptional() @IsString() @MaxLength(2000) lastError?: string;
}
