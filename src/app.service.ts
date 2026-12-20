import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Logger } from 'nestjs-pino';

@Injectable()
export class AppService {
  constructor(@InjectDrizzle() private readonly db : NodePgDatabase, private readonly logger : Logger){}
  async health(): Promise<{
    postgresql: string
  }> {
    let handshakeDBPostgre;
    try {
      await this.db.execute(sql`select 1;`)
      // this.logger.log(resultHandshakeDBPostgre)
      handshakeDBPostgre = "Healthy"
    } catch (error) {
      this.logger.error("DATABASE POSTGRESQL ERROR ON HANDSHAKE", error )
    }
    return {
      postgresql : String(handshakeDBPostgre)
    };
  }

}
