import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { ConnectChannelDto } from './dto/connect-channel.dto';
import { ChannelsService } from './channels.service';

@Controller('whatsapp/channels')
export class ChannelsController {
    constructor(private readonly channelsService: ChannelsService) {}

    @Post('connect')
    connect(@Body() dto: ConnectChannelDto, @Req() request: FastifyRequest) {
        const tenantId = request.headers['x-tenant-id'];
        return this.channelsService.connect(
            dto,
            typeof tenantId === 'string' ? tenantId : '',
        );
    }

    @Get()
    list(@Req() request: FastifyRequest) {
        const tenantId = request.headers['x-tenant-id'];
        return this.channelsService.list(
            typeof tenantId === 'string' ? tenantId : '',
        );
    }
}
