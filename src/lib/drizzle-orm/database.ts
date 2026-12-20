import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { relations } from './relationship.js';
import { TransactionHost } from '@nestjs-cls/transactional';
import { TransactionalAdapterDrizzleOrm } from '@nestjs-cls/transactional-adapter-drizzle-orm';

export type Database = NodePgDatabase<typeof relations>;
export type TransactionDatabase = TransactionHost<TransactionalAdapterDrizzleOrm<Database>>;
