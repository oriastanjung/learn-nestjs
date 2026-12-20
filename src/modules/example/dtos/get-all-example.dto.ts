import { z } from 'zod';
import { Example, examples } from '../entities/example.entity.js';
import { PaginationMeta, paginationSchema } from '@/commons/dtos/pagination.dto.js';
import { createSelectSchema } from 'drizzle-zod';


// request
export const requestGetAllExamples = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10)
})

export type RequestGetAllExamples = z.infer<typeof requestGetAllExamples>;


// response
const responseOneExample = createSelectSchema(examples).omit({
  deletedAt: true,
});

export const responseGetAllExamples = paginationSchema(responseOneExample);
export type ResponseGetAllExamples = z.infer<typeof responseGetAllExamples>
export const toExampleResponses = ({
  rows,
  meta
}: {
  rows: Example[];
  meta : PaginationMeta
}): ResponseGetAllExamples => {
  return {
    data: rows.map((item) => ({
      id: item.id,
      name: item.name,
      userId : item.userId,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      deletedAt: item.deletedAt ?? null,
    })),
    meta,
  };
};
