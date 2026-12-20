
import { DATABASE_URL } from '@/config/index.js';
import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { relations } from "@/lib/drizzle-orm/relationship.js"

@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: DATABASE_URL!,
      relations
    }),
  ],
})
export class DrizzleOrmModule {}
