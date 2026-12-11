import { asClass, type AwilixContainer } from "awilix"
import { RelationshipController } from "./relationship.controller.js"
import { RelationshipRepository } from "./relationship.repository.js"
import { RelationshipService } from "./relationship.service.js"

export function registerRelationship(container: AwilixContainer): void {
  container.register({
    relationshipRepository: asClass(RelationshipRepository).scoped(),
    relationshipService: asClass(RelationshipService).scoped(),
    relationshipController: asClass(RelationshipController).scoped()
  })
}
