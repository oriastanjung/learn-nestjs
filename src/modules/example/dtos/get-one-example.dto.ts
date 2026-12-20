import { z } from 'zod';
import { examples } from '../entities/example.entity.js';
import { createSelectSchema } from 'drizzle-zod';
import { users } from '@/modules/user/entities/user.entity.js';
import { exampleNotes } from '../entities/example-notes.entity.js';

// request
export const requestGetOneExampleParam = z.uuid()
export type RequestGetOneExampleParam = z.infer<typeof requestGetOneExampleParam>;


// response
export const responseGetOneExample = createSelectSchema(examples).omit({
  deletedAt: true,
}).extend({
  user: createSelectSchema(users).omit({password : true}),
  notes: z.array(createSelectSchema(exampleNotes))
});
export type ResponseGetOneExample = z.infer<typeof responseGetOneExample>;
