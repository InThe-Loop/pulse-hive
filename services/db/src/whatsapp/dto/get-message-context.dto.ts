import { IsString, MaxLength } from 'class-validator';

export class GetMessageContextDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;
}