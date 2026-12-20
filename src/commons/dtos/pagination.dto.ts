import {z} from "zod";

export const paginationMetaSchema = z.object({
  totalData: z.coerce.number().min(0).default(0),
  page: z.coerce.number().min(1).default(1),
  pageSize: z.coerce.number().min(1).max(100).default(1),
  hasNext: z.boolean(),
  hasPrevious: z.boolean()
})

export type PaginationMeta = z.infer<typeof paginationMetaSchema>

export const paginationSchema = <T extends z.ZodType>(item: T) => z.object({
  data: z.array(item),
  meta: paginationMetaSchema
})


export function returnMeta({
  page,
  pageSize,
  totalData,
}: {
  page: number;
  pageSize: number;
  totalData: number;
}) : PaginationMeta {
  const hasNext = page * pageSize < totalData;
  const hasPrevious = page > 1;
  return {
    totalData,
    page,
    pageSize,
    hasNext,
    hasPrevious,
  };
}
