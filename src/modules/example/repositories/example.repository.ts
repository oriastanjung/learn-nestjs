import { Injectable } from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import {
  CreateExample,
  Example,
  examples,
} from '../entities/example.entity.js';
import { InjectDrizzle } from '@nestjs/drizzle';
import { isNull } from 'drizzle-orm';
import { type TransactionDatabase } from '@/lib/drizzle-orm/database.js';
import { type RequestGetAllExamples } from '../dtos/get-all-example.dto.js';

@Injectable()
export class ExampleRepository {
  constructor(
    @InjectDrizzle() private readonly txHost: TransactionDatabase,
    private readonly logger: Logger,
  ) {}

  async createOne({ payload }: { payload: CreateExample }): Promise<Example> {
    const [example] = await this.txHost.tx
      .insert(examples)
      .values(payload)
      .returning();

    return example;
  }

  async getOneExampleById({
    id,
  }: {
    id: string;
  }) {
    const example = await this.txHost.tx.query.examples.findFirst({
      where: {
        id: id,
        deletedAt: { isNull: true },
      },
      with: {
        user: {
          columns: {
            passwordHash: false
          },
        },
        notes: {
          where: {
            deletedAt: {
              isNull : true
            }
          }
        }
      },
    });
    return example;
  }

  async getAll({ query }: { query: RequestGetAllExamples }): Promise<{
    rows: Example[];
    totalData: number;
  }> {
    const notDeleted = isNull(examples.deletedAt);
    const [rows, totalData] = await Promise.all([
      this.txHost.tx.query.examples.findMany({
        where: {
          deletedAt: {
            isNull: true
          }
        },
        orderBy: {
          createdAt: 'desc',
          updatedAt : 'desc'
        },
        limit: query.pageSize,
        offset : (query.page - 1) * query.pageSize
      }),

      this.txHost.tx.$count(examples, notDeleted),
    ]);

    return {
      rows,
      totalData,
    };
  }
}
