import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { Public } from '@nestjs/authentication';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public()
  async health(): Promise<{postgresql : string}> {
    return await this.appService.health();
  }
}
