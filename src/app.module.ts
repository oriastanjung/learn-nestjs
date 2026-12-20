import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ExampleModule } from './modules/example/example.module.js';
import { AppLoggerModule } from './lib/logger/logger.module.js';
import { DrizzleOrmModule } from './lib/drizzle-orm/drizzle-orm.module.js';
import { CLSModule } from './lib/drizzle-orm/cls-module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [
    AppLoggerModule,
    ExampleModule,
    DrizzleOrmModule,
    CLSModule,
    AuthModule,
  ], // register all modules here
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
