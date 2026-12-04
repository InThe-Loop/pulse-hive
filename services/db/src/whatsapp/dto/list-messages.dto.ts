import {
    IsInt,
    IsOptional,
    IsString,
    Max,
    MaxLength,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ListMessagesDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

    @IsString()
    @MaxLength(128)
    conversationId!: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit?: number;

    @IsOptional()
    @IsString()
    @MaxLength(128)
    cursor?: string;
}