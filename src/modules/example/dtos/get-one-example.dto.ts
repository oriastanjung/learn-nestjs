import { z } from 'zod';
import { examples } from '../entities/example.entity.js';
import { createSelectSchema } from 'drizzle-zod';
import { users } from '@/modules/user/entities/user.entity.js';
import { exampleNotes } from '../entities/example-notes.entity.js';
import { userRoles } from '@/modules/user/entities/user-roles.entity.js';

// request
export const requestGetOneExampleParam = z.uuid()
export type RequestGetOneExampleParam = z.infer<typeof requestGetOneExampleParam>;


// response
export const responseGetOneExample = createSelectSchema(examples).omit({
  deletedAt: true,
}).extend({
  user: createSelectSchema(users).omit({passwordHash : true}).extend({
    roles: z.array(z.enum(userRoles.enumValues))
  }),
  notes: z.array(createSelectSchema(exampleNotes))
});
export type ResponseGetOneExample = z.infer<typeof responseGetOneExample>;
