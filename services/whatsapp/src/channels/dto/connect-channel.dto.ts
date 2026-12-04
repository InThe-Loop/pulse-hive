import { IsString, MaxLength } from 'class-validator';

export class ConnectChannelDto {
    @IsString() @MaxLength(4096) code!: string;
    @IsString() @MaxLength(128) wabaId!: string;
    @IsString() @MaxLength(128) phoneNumberId!: string;
}
