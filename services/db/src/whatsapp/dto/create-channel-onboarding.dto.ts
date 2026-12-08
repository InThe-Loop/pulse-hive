import { IsIn, IsString, MaxLength } from 'class-validator';

export class CreateChannelOnboardingDto {
    @IsString() @MaxLength(128) tenantId!: string;
    @IsString() @MaxLength(128) onboardingSessionId!: string;
    @IsIn(['COEXISTENCE', 'CLOUD_API']) onboardingMode!: string;
}
