import type { AiClientService } from "./ai-client/index.js"
import type {
  AiProviderController,
  AiProviderRepository,
  AiProviderService
} from "./ai-provider/index.js"
import type {
  ChatController,
  ChatRepository,
  ChatService
} from "./chat/index.js"
import type { DocumentAnalysisService } from "./document-analysis/index.js"
import type {
  EmbeddingController,
  EmbeddingService,
  FilesystemVectorStore
} from "./embedding/index.js"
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
  SecretController,
  SecretRepository,
  SecretService
} from "./secret/index.js"

declare module "@fastify/awilix" {
  interface Cradle {
    // ai-client
    aiClientService: AiClientService
    // ai-provider
    aiProviderController: AiProviderController
    aiProviderRepository: AiProviderRepository
    aiProviderService: AiProviderService
    // chat
    chatController: ChatController
    chatRepository: ChatRepository
    chatService: ChatService
    // document-analysis
    documentAnalysisService: DocumentAnalysisService
    // embedding
    embeddingController: EmbeddingController
    embeddingService: EmbeddingService
    embeddingVectorStore: FilesystemVectorStore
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
    // secret
    secretController: SecretController
    secretRepository: SecretRepository
    secretService: SecretService
  }
}
