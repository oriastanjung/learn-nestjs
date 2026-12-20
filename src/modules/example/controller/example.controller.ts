import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ExampleService } from '../services/example.service.js';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { type RequestGetAllExamples, requestGetAllExamples, ResponseGetAllExamples, responseGetAllExamples } from '../dtos/get-all-example.dto.js';
import { type RequestGetOneExampleParam, requestGetOneExampleParam, ResponseGetOneExample, responseGetOneExample } from '../dtos/get-one-example.dto.js';
import { type RequestCreateOneExample, requestCreateOneExample, responseCreateOneExample } from '../dtos/create-one-example.dto.js';

@Controller({
  path: `example`,
})
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get()
  @ApiOperation({
    summary: 'Get Pagination Examples',
    description: 'Return pagination result of the querry',
  })
  @ApiOkResponse({
    description: 'Response Success Pagination',
    standardSchema: responseGetAllExamples,
  })
  async getAll(
    @Query({ schema: requestGetAllExamples }) query: RequestGetAllExamples,
  ): Promise<ResponseGetAllExamples> {
    return await this.exampleService.getAll({ query });
  }

  @Get('get-one/:id')
  @ApiOperation({
    summary: 'Get One Example Data',
    description: 'Return the Example Data with its uuid',
  })
  @ApiOkResponse({
    description: 'Response after success getting one example',
    standardSchema: responseGetOneExample,
  })
  async getOne(
    @Param('id', { schema: requestGetOneExampleParam })
    id: RequestGetOneExampleParam,
  ): Promise<ResponseGetOneExample> {
    const result = await this.exampleService.getOne({ id });
    return result;
  }

  @Post()
  @ApiOperation({
    summary: 'Create One Example Data',
    description: 'Return the Example Data with its uuid',
  })
  @ApiCreatedResponse({
    description: 'Response after success creating example',
    standardSchema: responseCreateOneExample,
  })
  async createOne(
    @Body({ schema: requestCreateOneExample }) body: RequestCreateOneExample,
  ) {
    return await this.exampleService.createOne({ body });
  }
}
