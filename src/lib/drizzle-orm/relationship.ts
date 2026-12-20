import { defineRelations } from 'drizzle-orm';
import { users } from '@/modules/user/entities/user.entity.js';
import { examples } from '@/modules/example/entities/example.entity.js';
import { exampleNotes } from '@/modules/example/entities/example-notes.entity.js';
import { refreshTokens } from '@/modules/auth/entities/refresh-tokens.entity.js';

export const relations = defineRelations(
  { users, examples, exampleNotes, refreshTokens },
  (r) => ({
    users: {
      example: r.one.examples({ from: r.users.id, to: r.examples.userId }),
    },
    examples: {
      user: r.one.users({
        from: r.examples.userId,
        to: r.users.id,
        optional: false,
      }),
      notes: r.many.exampleNotes({
        from: r.examples.id,
        to: r.exampleNotes.exampleId,
      }),
    },
  }),
);
