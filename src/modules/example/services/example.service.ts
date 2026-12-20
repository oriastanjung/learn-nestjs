import { Injectable, NotFoundException } from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import { ExampleRepository } from '../repositories/example.repository.js';
import { returnMeta } from '@/commons/dtos/pagination.dto.js';
import { Transactional } from '@nestjs-cls/transactional';
import { RequestGetAllExamples, ResponseGetAllExamples, toExampleResponses } from '../dtos/get-all-example.dto.js';
import { ResponseGetOneExample } from '../dtos/get-one-example.dto.js';
import { RequestCreateOneExample, ResponseCreateOneExample } from '../dtos/create-one-example.dto.js';

@Injectable()
export class ExampleService {
  constructor(
    private readonly logger: Logger,
    private readonly exampleRepo: ExampleRepository,
  ) {}

  async getAll({
    query,
  }: {
    query: RequestGetAllExamples;
  }): Promise<ResponseGetAllExamples> {
    const result = await this.exampleRepo.getAll({ query });
    const meta = returnMeta({
      page: query.page,
      pageSize: query.pageSize,
      totalData: result.totalData,
    });
    return toExampleResponses({ rows: result.rows, meta });
  }

  async getOne({ id }: { id: string }): Promise<ResponseGetOneExample> {
    const result = await this.exampleRepo.getOneExampleById({ id });
    if (!result) {
      throw new NotFoundException('HTTP ERROR : Example Not Found');
    }
    return result;
  }

  @Transactional()
  async createOne({
    body,
  }: {
    body: RequestCreateOneExample;
  }): Promise<ResponseCreateOneExample> {
    const response = await this.exampleRepo.createOne({
      payload: {
        userId : "0000-0000-0000-0000",
        name: body.name,
      },
    });

    const data: ResponseCreateOneExample = {
      id: response.id,
      name: response.name,
      userId : "0000-0000-0000-0000",
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };

    return data;
  }
}
