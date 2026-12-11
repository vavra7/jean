import type { AccountingController } from "./accounting/accounting.controller.js"
import type { AccountingService } from "./accounting/accounting.service.js"
import type { ReceiptDateService } from "./accounting/receipt-date.js"
import type { EntityController } from "./entity/entity.controller.js"
import type { EntityRepository } from "./entity/entity.repository.js"
import type { EntityService } from "./entity/entity.service.js"
import type { RelationshipController } from "./relationship/relationship.controller.js"
import type { RelationshipRepository } from "./relationship/relationship.repository.js"
import type { RelationshipService } from "./relationship/relationship.service.js"

declare module "@fastify/awilix" {
  interface Cradle {
    accountingController: AccountingController
    accountingService: AccountingService
    receiptDateService: ReceiptDateService
    entityController: EntityController
    entityRepository: EntityRepository
    entityService: EntityService
    relationshipController: RelationshipController
    relationshipRepository: RelationshipRepository
    relationshipService: RelationshipService
  }
}
