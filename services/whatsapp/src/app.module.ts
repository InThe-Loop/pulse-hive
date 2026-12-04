import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WebhooksController } from './webhooks/webhooks.controller';
import { WebhooksService } from './webhooks/webhooks.service';
import { ChannelsController } from './channels/channels.controller';
import { ChannelsService } from './channels/channels.service';
import { MessagesController } from './messages/messages.controller';
import { MessagesService } from './messages/messages.service';
import { environmentValidationSchema } from './config/configuration';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            validationSchema: environmentValidationSchema,
            validationOptions: { allowUnknown: true, abortEarly: false },
        }),
    ],
    controllers: [
        WebhooksController,
        ChannelsController,
        MessagesController,
    ],
    providers: [
        WebhooksService,
        ChannelsService,
        MessagesService,
    ],
})
export class AppModule {}