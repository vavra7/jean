import type {
  AccountingController,
  AccountingService,
  ReceiptDateService
} from "./accounting/index.js"
import type {
  AiProviderController,
  AiProviderRepository,
  AiProviderService
} from "./ai-provider/index.js"
import type {
  FileController,
  FileRepository,
  FileService
} from "./file/index.js"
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
  NodeController,
  NodeRepository,
  NodeService
} from "./node/index.js"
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
    // ai-provider
    aiProviderController: AiProviderController
    aiProviderRepository: AiProviderRepository
    aiProviderService: AiProviderService
    // file
    fileController: FileController
    fileRepository: FileRepository
    fileService: FileService
    // google-drive
    googleDriveClient: GoogleDriveClient
    googleDriveController: GoogleDriveController
    googleDriveService: GoogleDriveService
    // ingestion
    ingestionController: IngestionController
    ingestionService: IngestionService
    // node
    nodeController: NodeController
    nodeRepository: NodeRepository
    nodeService: NodeService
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
