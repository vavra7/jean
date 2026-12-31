import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import type { AiProvider, CreateAiProviderInput } from "./types.js"

export async function createAiProvider(
  input: CreateAiProviderInput
): Promise<AiProvider> {
  if (input.secretId) {
    const secret = await SecretModel.findById(input.secretId)
    if (!secret)
      throw Object.assign(new Error("Secret not found"), { statusCode: 400 })
  }
  const aiProvider = await AiProviderModel.create({
    providerName: input.providerName,
    modelName: input.modelName,
    baseUrl: input.baseUrl,
    modelId: input.modelId,
    secretId: input.secretId
  })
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
