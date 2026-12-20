import { Module } from "@nestjs/common";
import { ExampleService } from "./services/example.service.js";
import { ExampleController } from "./controller/example.controller.js";
import { ExampleRepository } from "./repositories/example.repository.js";

@Module({
  imports: [],
  controllers: [ExampleController],
  providers : [ExampleService, ExampleRepository], // INTERNAL all the core services and repositories put it in here so all the injected module is treated as dependency injection
  exports : [ExampleService] // will be used by others public when injecting the ExampleModule
})
export class ExampleModule{}
