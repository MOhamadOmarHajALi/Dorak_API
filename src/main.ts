import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { appValidationPipe } from './common/pipes/app-validation.pipe.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { UPLOADS_DIR, UPLOADS_URL_PREFIX } from './uploads/uploads.constants.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

// داخل bootstrap() بعد إنشاء app
app.useStaticAssets(UPLOADS_DIR, {
  prefix: `${UPLOADS_URL_PREFIX}/`,
  maxAge: '30d',
  immutable: true,                                    // الأسماء عشوائية فلا يتغير محتواها أبداً
  setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
});
app.enableCors({
  origin: [
    'http://localhost:3000',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean),
  });
  app.useGlobalPipes(appValidationPipe());
  app.useGlobalFilters(new AllExceptionsFilter());
  if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);

  // Swagger (احذف الكتلة إن لم تثبّت @nestjs/swagger)
  app.setGlobalPrefix('api/v1');

const config = new DocumentBuilder()
  .setTitle('Dorak API')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

const document = SwaggerModule.createDocument(app, config);

// استخدم 'docs' فقط لأن 'api/v1' مضافة تلقائياً من GlobalPrefix
SwaggerModule.setup('api/v1/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();