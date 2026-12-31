import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import type { AiProvider } from "./types.js"

export async function getAiProvider(id: string): Promise<AiProvider> {
  const aiProvider = await AiProviderModel.findById(id)
  if (!aiProvider)
    throw Object.assign(new Error("Ai provider not found"), { statusCode: 404 })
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
}
