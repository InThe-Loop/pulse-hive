import {
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
} from 'class-validator';

export class AssignConversationDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;

    @IsOptional()
    @IsUUID()
    assignedUserId?: string | null;
}