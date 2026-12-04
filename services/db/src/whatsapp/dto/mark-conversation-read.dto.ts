import { IsString, MaxLength } from 'class-validator';

export class MarkConversationReadDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;
}