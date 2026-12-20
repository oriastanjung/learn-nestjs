import { IS_PRODUCTION } from '@/config/index.js';
import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        level: IS_PRODUCTION ? 'info' : 'debug',
        transport: IS_PRODUCTION
          ? undefined
          : {
              options: {
                singleLine: true,
                translateTime: 'SYS:HH:MM:ss.l',
                ignore: 'pid,hostname,req,res,responseTime,context',
                messageFormat: '{if context}[{context}] {end}{msg}',
              },
              target: 'pino-pretty',
            },
        customSuccessMessage: (req, res, responseTime) => {
          return `${req.method} ${req.url} ${res.statusCode} ${responseTime}ms`;
        },
        customLogLevel: (_req, res, error) => {
          if (error || res.statusCode >= 500) return 'error'
          if (res.statusCode >= 400) return 'warn'
          return 'info'
        },
      },
    }),
  ],
})
export class AppLoggerModule {}
