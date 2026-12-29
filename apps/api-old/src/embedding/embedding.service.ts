import type { AiClientService } from "../ai-client/index.js"
import { AiProviderKind } from "../ai-provider/index.js"
import { chunkText } from "./embedding.chunker.js"
import type { FilesystemVectorStore } from "./embedding.filesystem.js"
import type {
  EmbeddingMatchDto,
  EmbeddingSearchBody
} from "./embedding.types.js"

export class EmbeddingService {
  private readonly aiClientService: AiClientService
  private readonly embeddingVectorStore: FilesystemVectorStore

  constructor({
    aiClientService,
    embeddingVectorStore
  }: {
    aiClientService: AiClientService
    embeddingVectorStore: FilesystemVectorStore
  }) {
    this.aiClientService = aiClientService
    this.embeddingVectorStore = embeddingVectorStore
  }

  public async search(body: EmbeddingSearchBody): Promise<EmbeddingMatchDto[]> {
    if (!(await this.aiClientService.hasProvider(AiProviderKind.Embedding))) {
      return []
    }
    const vector = await this.aiClientService.embed(
      AiProviderKind.Embedding,
      body.query
    )
    const matches = await this.embeddingVectorStore.search(vector, body.limit)
    return matches.map(({ fileId, score, text }) => ({ fileId, text, score }))
  }

  /** @internal */
  public async index(fileId: string, text: string): Promise<void> {
    const chunks = chunkText(text)
    const vectors = await Promise.all(
      chunks.map(chunk =>
        this.aiClientService.embed(AiProviderKind.Embedding, chunk)
      )
    )
    await this.embeddingVectorStore.upsert(
      fileId,
      chunks.map((chunk, i) => ({ text: chunk, vector: vectors[i] }))
    )
  }
}
