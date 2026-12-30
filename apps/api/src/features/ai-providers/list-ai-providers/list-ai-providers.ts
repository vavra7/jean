import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import type { AiProviderDto } from "./types.js"

export async function listAiProviders(): Promise<AiProviderDto[]> {
  const aiProviders = await AiProviderModel.find().sort({ createdAt: 1 })
  return aiProviders.map(aiProvider => {
    return {
      id: aiProvider._id.toString(),
      providerName: aiProvider.providerName,
      modelName: aiProvider.modelName,
      baseUrl: aiProvider.baseUrl,
      modelId: aiProvider.modelId,
      secretId: aiProvider.secretId ? aiProvider.secretId.toString() : null,
      createdAt: aiProvider.createdAt.toISOString(),
      updatedAt: aiProvider.updatedAt.toISOString()
    }
  })
}
