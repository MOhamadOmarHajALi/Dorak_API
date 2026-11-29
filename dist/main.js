import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { appValidationPipe } from './common/pipes/app-validation.pipe.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { UPLOADS_DIR, UPLOADS_URL_PREFIX } from './uploads/uploads.constants.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configuredOrigins = (process.env.CORS_ORIGINS ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    app.enableCors({
        origin: configuredOrigins.length > 0
            ? configuredOrigins
            : ['http://localhost:3000'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useStaticAssets(UPLOADS_DIR, {
        prefix: `${UPLOADS_URL_PREFIX}/`,
        maxAge: '30d',
        immutable: true,
        setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(appValidationPipe());
    app.useGlobalFilters(new AllExceptionsFilter());
    if (process.env.TRUST_PROXY === '1') {
        app.set('trust proxy', 1);
    }
    const config = new DocumentBuilder()
        .setTitle('Dorak API')
        .setDescription('Dorak REST API documentation')
        .setVersion('1.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT token only (without "Bearer " prefix)',
    }, 'bearer')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/v1/docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
        },
    });
    const port = process.env.SERVER_PORT || process.env.PORT || 3000;
    app.listen(port, "0.0.0.0", () => {
        console.log(`Server listening on 0.0.0.0:${port}`);
    });
}
bootstrap();
//# sourceMappingURL=main.js.map