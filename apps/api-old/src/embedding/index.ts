import { asClass, type AwilixContainer } from "awilix"
import { EmbeddingController } from "./embedding.controller.js"
import { FilesystemVectorStore } from "./embedding.filesystem.js"
import { EmbeddingService } from "./embedding.service.js"

export { EmbeddingController, EmbeddingService, FilesystemVectorStore }
export { embeddingRoutes } from "./embedding.routes.js"
export type { EmbeddingMatchDto } from "./embedding.types.js"

export function registerEmbedding(container: AwilixContainer): void {
  container.register({
    embeddingVectorStore: asClass(FilesystemVectorStore).scoped(),
    embeddingService: asClass(EmbeddingService).scoped(),
    embeddingController: asClass(EmbeddingController).scoped()
  })
}
