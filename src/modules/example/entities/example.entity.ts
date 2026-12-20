import { timestamps } from '@/commons/entities/common.entities.js';
import { users } from '@/modules/user/entities/user.entity.js';
import { text, pgTable, uuid } from 'drizzle-orm/pg-core';

export const examples = pgTable('examples', {
  id: uuid().primaryKey().defaultRandom(),
  name: text(),
  // One to One , one user have one example, wajib ada unique()
  userId: uuid().notNull().unique().references(() => users.id, {onDelete : 'cascade'}),
  ...timestamps,
});

export type Example = typeof examples.$inferSelect;
export type CreateExample = typeof examples.$inferInsert;
