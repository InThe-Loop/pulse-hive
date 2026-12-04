import { IsString, MaxLength, MinLength } from 'class-validator';

export class SendMessageDto {
    @IsString()
    @MaxLength(128)
    conversationId!: string;

    @IsString()
    @MinLength(1)
    @MaxLength(4096)
    text!: string;
}