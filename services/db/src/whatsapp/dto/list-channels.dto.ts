import { IsString, MaxLength } from 'class-validator';

export class ListChannelsDto {
    @IsString() @MaxLength(128) tenantId!: string;
}
