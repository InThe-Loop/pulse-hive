import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ConnectChannelDto {
    @IsString() @MaxLength(128) tenantId!: string;
    @IsString() @MaxLength(128) wabaId!: string;
    @IsString() @MaxLength(128) phoneNumberId!: string;
    @IsString() @MaxLength(4096) accessTokenEncrypted!: string;
    @IsOptional() @IsString() @MaxLength(64) displayPhoneNumber?: string;
    @IsOptional() @IsString() @MaxLength(255) verifiedName?: string;
}
