import { APP_NAME, JWT_SECRET } from '@/config/index.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { Module } from '@nestjs/common';
import { RefreshTokenRepository } from './repositories/refresh-token.repository.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      accessToken: {
        key: JWT_SECRET,
        ttl: '15m',
        issuer: APP_NAME,
        audience: `${APP_NAME}-api`,
      },
      refreshToken: {
        ttl: '14d',
        absoluteTtl: '90d'
      }
    }),
  ],
  providers: [RefreshTokenRepository]
})
export class AuthModule {}
