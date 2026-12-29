import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai"
import { AiProviderKind, type AiProviderService } from "../ai-provider/index.js"
import type { SecretService } from "../secret/index.js"
import type { AiChatMessage } from "./ai-client.types.js"

export class AiClientService {
  private readonly aiProviderService: AiProviderService
  private readonly secretService: SecretService

  constructor({
    aiProviderService,
    secretService
  }: {
    aiProviderService: AiProviderService
    secretService: SecretService
  }) {
    this.aiProviderService = aiProviderService
    this.secretService = secretService
  }

  /** @internal */
  public async chat(
    kind: AiProviderKind,
    messages: AiChatMessage[]
  ): Promise<string> {
    const { apiKey, baseUrl, modelId } = await this.resolveProvider(kind)
    const model = new ChatOpenAI({
      apiKey,
      model: modelId,
      configuration: { baseURL: baseUrl },
      temperature: 0.7,
      maxTokens: 2048
    })
    const response = await model.invoke(messages)
    const content = response.content
    return typeof content === "string" ? content : JSON.stringify(content)
  }

  /** @internal */
  public async *stream(
    providerId: string,
    messages: AiChatMessage[]
  ): AsyncIterable<string> {
    const provider = await this.aiProviderService.findById(providerId)
    if (!provider) {
      throw new Error(`AiProvider with id ${providerId} not found`)
    }
    if (provider.kind !== AiProviderKind.Chat) {
      throw new Error(`AiProvider with id ${providerId} is not a chat provider`)
    }
    const apiKey = await this.secretService.getByName(provider.id)
    if (!apiKey) {
      throw new Error(`No secret found for AI provider ${provider.id}`)
    }
    const model = new ChatOpenAI({
      apiKey,
      model: provider.modelId,
      configuration: { baseURL: provider.baseUrl },
      temperature: 0.7,
      maxTokens: 2048
    })
    const stream = await model.stream(messages)
    for await (const chunk of stream) {
      const content = chunk.content
      if (typeof content === "string" && content) {
        yield content
      }
    }
  }

  /** @internal */
  public async embed(kind: AiProviderKind, text: string): Promise<number[]> {
    const { apiKey, baseUrl, modelId } = await this.resolveProvider(kind)
    const embeddings = new OpenAIEmbeddings({
      apiKey,
      model: modelId,
      configuration: { baseURL: baseUrl }
    })
    return embeddings.embedQuery(text)
  }

  /** @internal */
  public async hasProvider(kind: AiProviderKind): Promise<boolean> {
    const providers = await this.aiProviderService.findAll()
    return providers.some(provider => provider.kind === kind)
  }

  private async resolveProvider(kind: AiProviderKind): Promise<{
    baseUrl: string
    modelId: string
    apiKey: string
  }> {
    const providers = await this.aiProviderService.findAll()
    const provider = providers.find(provider => provider.kind === kind)
    if (!provider) {
      throw new Error(`No AI provider configured for kind ${kind}`)
    }
    const apiKey = await this.secretService.getByName(provider.id)
    if (!apiKey) {
      throw new Error(`No secret found for AI provider ${provider.id}`)
    }
    return { baseUrl: provider.baseUrl, modelId: provider.modelId, apiKey }
  }
}
