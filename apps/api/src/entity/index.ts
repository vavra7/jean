import { asClass, type AwilixContainer } from "awilix";
import { EntityController } from "./entity.controller.js";
import { EntityService } from "./entity.service.js";

export function registerEntity(container: AwilixContainer): void {
  container.register({
    entityService: asClass(EntityService).scoped(),
    entityController: asClass(EntityController).scoped(),
  });
}
