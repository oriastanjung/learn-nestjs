import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ALLOWED_ORIGINS, PORT, PREFIX_API_PATH } from './config/index.js';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Logger as PinoLogger } from 'nestjs-pino';
import { Logger, StandardSchemaValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { randomUUIDv7 } from 'node:crypto';
import { ProblemDetailsFilter } from './lib/http/problem-details.filter.js';
import { AppService } from './app.service.js';

async function bootstrap() {
  const pinoLogger = new Logger('Bootstrap');
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({
      genReqId: () => randomUUIDv7(),
    }),
    {
      bufferLogs: true,
    },
  );

  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.useGlobalFilters(new ProblemDetailsFilter());
  app.useLogger(app.get(PinoLogger));
  app.setGlobalPrefix(PREFIX_API_PATH);
  app
    .getHttpAdapter()
    .getInstance()
    .addHook('onRequest', async (request, reply) => {
      reply.header('x-request-id', request.id);
    });

  // scalar config plugin
  const config = new DocumentBuilder()
    .setTitle('Learn NestJS')
    .setVersion('0.0.1')
    .build();
  const document = SwaggerModule.createDocument(app, config);

  // install scalar
  app.use(
    '/api/docs',
    apiReference({
      content: document,
      withFastify: true,
    }),
  );

  // security layers
  app.useSecurityHeaders();
  app.enableCors({
    origin: ALLOWED_ORIGINS,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
  });
  app.enableCsrfProtection(
    {
      trustedOrigins : ALLOWED_ORIGINS
    }
  );

  await app.listen(PORT, '0.0.0.0');
  const handshakeStatus = await app.get(AppService).health();
  pinoLogger.log(`${JSON.stringify(handshakeStatus, null, 2)}`);
  pinoLogger.log(`ALLOWED ORIGINS : ${ALLOWED_ORIGINS}`);
  pinoLogger.log('Running On : http://localhost:' + PORT);
  pinoLogger.log('Docs available in http://localhost:' + PORT + '/api/docs');
}

await bootstrap();
