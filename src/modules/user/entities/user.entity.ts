import { text, pgTable, uuid, boolean } from 'drizzle-orm/pg-core';
import { timestamps } from '@/commons/entities/common.entities.js';
import { userRoles } from './user-roles.entity.js';

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  email: text().unique().notNull(),
  passwordHash: text().notNull(),
  name: text(),
  emailVerified: boolean().notNull().default(false),
  roles: userRoles().array().notNull().default(['user']),
  ...timestamps,
});

export type User = typeof users.$inferSelect;
export type CreateUser = typeof users.$inferInsert;


