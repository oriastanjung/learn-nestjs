import { timestamps } from '@/commons/entities/common.entities.js';
import { pgTable, text, uuid } from 'drizzle-orm/pg-core';
import { examples } from './example.entity.js';

export const exampleNotes = pgTable('example_notes', {
  id: uuid().primaryKey().defaultRandom(),
  note: text(),
  // one to many
  exampleId: uuid().notNull().references(() => examples.id, {onDelete : 'cascade'}),
  ...timestamps,
});

export type ExampleNote = typeof exampleNotes.$inferSelect;
export type CreateExampleNote = typeof exampleNotes.$inferInsert;
