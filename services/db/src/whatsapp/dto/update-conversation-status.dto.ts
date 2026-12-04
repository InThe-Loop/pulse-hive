import {
    IsIn,
    IsString,
    MaxLength,
} from 'class-validator';

export class UpdateConversationStatusDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;

    @IsString()
    @IsIn(['OPEN', 'CLOSED'])
    status!: 'OPEN' | 'CLOSED';
}