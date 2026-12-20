import { text, pgTable, uuid } from 'drizzle-orm/pg-core';
import { timestamps } from '@/commons/entities/common.entities.js';

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  email: text().unique().notNull(),
  password: text().notNull(),
  name: text(),
  ...timestamps,
});

export type User = typeof users.$inferSelect;
export type CreateUser = typeof users.$inferInsert;
