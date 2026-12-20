import { z } from 'zod';
import { examples } from '../entities/example.entity.js';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

// request
export const requestCreateOneExample = createInsertSchema(examples).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});

export type RequestCreateOneExample = z.infer<typeof requestCreateOneExample>;

// response
export const responseCreateOneExample = createSelectSchema(examples).omit({
  deletedAt : true
})
export type ResponseCreateOneExample = z.infer<typeof responseCreateOneExample>;
