import { asClass, type AwilixContainer } from "awilix"
import type { EntityService } from "../entity/entity.service.js"
import { RelationshipController } from "./relationship.controller.js"
import { RelationshipRepository } from "./relationship.repository.js"
import { RelationshipService } from "./relationship.service.js"

export function registerRelationship(container: AwilixContainer): void {
  container.register({
    relationshipRepository: asClass(RelationshipRepository).scoped(),
    relationshipService: asClass(RelationshipService)
      .scoped()
      .inject(resolvingContainer => ({
        entityService: new Proxy(
          {},
          {
            get: (_target, property) =>
              Reflect.get(
                resolvingContainer.resolve<EntityService>("entityService"),
                property
              )
          }
        )
      })),
    relationshipController: asClass(RelationshipController).scoped()
  })
}
