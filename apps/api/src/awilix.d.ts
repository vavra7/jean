import type {
  AccountingController,
  AccountingService,
  ReceiptDateService
} from "./accounting/index.js"
import type {
  EntityController,
  EntityRepository,
  EntityService
} from "./entity/index.js"
import type {
  GoogleDriveClient,
  GoogleDriveController,
  GoogleDriveService
} from "./google-drive/index.js"
import type {
  IngestionController,
  IngestionService
} from "./ingestion/index.js"
import type {
  RelationshipController,
  RelationshipRepository,
  RelationshipService
} from "./relationship/index.js"
import type {
  TokenController,
  TokenRepository,
  TokenService
} from "./token/index.js"

declare module "@fastify/awilix" {
  interface Cradle {
    // accounting
    accountingController: AccountingController
    accountingService: AccountingService
    receiptDateService: ReceiptDateService
    // entity
    entityController: EntityController
    entityRepository: EntityRepository
    entityService: EntityService
    // google-drive
    googleDriveClient: GoogleDriveClient
    googleDriveController: GoogleDriveController
    googleDriveService: GoogleDriveService
    // ingestion
    ingestionController: IngestionController
    ingestionService: IngestionService
    // relationship
    relationshipController: RelationshipController
    relationshipRepository: RelationshipRepository
    relationshipService: RelationshipService
    // token
    tokenController: TokenController
    tokenRepository: TokenRepository
    tokenService: TokenService
  }
}
