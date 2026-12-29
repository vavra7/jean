import { Types } from "mongoose"
import type { SecretService } from "../secret/index.js"
import type { AiProviderRepository } from "./ai-provider.repository.js"
import type {
  AiProvider,
  AiProviderCreateDto,
  AiProviderDto,
  AiProviderPingDto,
  AiProviderUpdateDto
} from "./ai-provider.types.js"

export class AiProviderService {
  private readonly aiProviderRepository: AiProviderRepository
  private readonly secretService: SecretService

  constructor({
    aiProviderRepository,
    secretService
  }: {
    aiProviderRepository: AiProviderRepository
    secretService: SecretService
  }) {
    this.aiProviderRepository = aiProviderRepository
    this.secretService = secretService
  }

  public async create(data: AiProviderCreateDto): Promise<AiProviderDto> {
    const providerId = new Types.ObjectId().toString()
    const secret = await this.secretService.create({
      name: providerId,
      value: data.apiKey
    })
    const provider = await this.aiProviderRepository.create({
      id: providerId,
      name: data.name,
      kind: data.kind,
      baseUrl: data.baseUrl,
      secretId: secret.id,
      modelId: data.modelId
    })
    return this.toDto(provider)
  }

  public async findAll(): Promise<AiProviderDto[]> {
    const providers = await this.aiProviderRepository.findAll()
    return providers.map(provider => this.toDto(provider))
  }

  public async findById(id: string): Promise<AiProviderDto | null> {
    const provider = await this.aiProviderRepository.findById(id)
    return provider ? this.toDto(provider) : null
  }

  public async updateById(
    id: string,
    data: AiProviderUpdateDto
  ): Promise<AiProviderDto | null> {
    const provider = await this.aiProviderRepository.updateById(id, data)
    return provider ? this.toDto(provider) : null
  }

  public async deleteById(id: string): Promise<AiProviderDto | null> {
    const provider = await this.aiProviderRepository.deleteById(id)
    if (!provider) {
      return null
    }
    if (provider.secretId) {
      await this.secretService.deleteById(provider.secretId)
    }
    return this.toDto(provider)
  }

  public async ping(id: string): Promise<AiProviderPingDto | null> {
    const provider = await this.aiProviderRepository.findById(id)
    if (!provider) {
      return null
    }
    const apiKey = await this.secretService.getByName(provider.id)
    const startedAt = Date.now()
    try {
      const response = await fetch(`${provider.baseUrl}/models`, {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(10000)
      })
      const latencyMs = Date.now() - startedAt
      if (!response.ok) {
        return {
          ok: false,
          latencyMs,
          error: `Probe failed (${response.status})`
        }
      }
      return { ok: true, latencyMs, error: null }
    } catch (error) {
      const latencyMs = Date.now() - startedAt
      return {
        ok: false,
        latencyMs,
        error: error instanceof Error ? error.message : String(error)
      }
    }
  }

  private toDto(provider: AiProvider): AiProviderDto {
    return {
      id: provider.id,
      name: provider.name,
      kind: provider.kind,
      baseUrl: provider.baseUrl,
      secretId: provider.secretId,
      modelId: provider.modelId
    }
  }
}
