import { asClass, type AwilixContainer } from "awilix"
import { EntityController } from "./entity.controller.js"
import { EntityRepository } from "./entity.repository.js"
import { EntityService } from "./entity.service.js"

export { EntityController, EntityRepository, EntityService }
export { entityRoutes } from "./entity.routes.js"

export function registerEntity(container: AwilixContainer): void {
  container.register({
    entityRepository: asClass(EntityRepository).scoped(),
    entityService: asClass(EntityService).scoped(),
    entityController: asClass(EntityController).scoped()
  })
}
