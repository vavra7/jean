import type { AiProviderRepository } from "./ai-provider.repository.js"
import type {
  AiProvider,
  AiProviderCreateDto,
  AiProviderDto,
  AiProviderUpdateDto
} from "./ai-provider.types.js"

export class AiProviderService {
  private readonly aiProviderRepository: AiProviderRepository

  constructor({
    aiProviderRepository
  }: {
    aiProviderRepository: AiProviderRepository
  }) {
    this.aiProviderRepository = aiProviderRepository
  }

  public async create(data: AiProviderCreateDto): Promise<AiProviderDto> {
    const provider = await this.aiProviderRepository.create(data)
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
    return provider ? this.toDto(provider) : null
  }

  private toDto(provider: AiProvider): AiProviderDto {
    return {
      id: provider.id,
      name: provider.name,
      baseUrl: provider.baseUrl,
      apiKey: provider.apiKey,
      modelId: provider.modelId
    }
  }
}
