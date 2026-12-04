import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create<NestFastifyApplication>(
        AppModule,
        new FastifyAdapter({ bodyLimit: 10485760 }),
        { rawBody: true },
    );

    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));

    const port = Number(process.env.PORT ?? 4004);
    await app.listen(port, '0.0.0.0');
    new Logger('WhatsAppService').log(`WhatsApp service listening on ${port}`);
}

void bootstrap();
