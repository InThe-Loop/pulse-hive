import {
    IsInt,
    IsOptional,
    IsString,
    Max,
    MaxLength,
    Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ListConversationsDto {
    @IsString()
    @MaxLength(128)
    tenantId!: string;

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

    @IsOptional()
    @IsString()
    @MaxLength(100)
    search?: string;
}