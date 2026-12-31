import { Types } from "mongoose"
import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import type { AiProvider, UpdateAiProviderInput } from "./types.js"

export async function updateAiProvider(
  id: string,
  input: UpdateAiProviderInput
): Promise<AiProvider> {
  const aiProvider = await AiProviderModel.findById(id)
  if (!aiProvider)
    throw Object.assign(new Error("Ai provider not found"), { statusCode: 404 })
  if (input.secretId) {
    const secret = await SecretModel.findById(input.secretId)
    if (!secret)
      throw Object.assign(new Error("Secret not found"), { statusCode: 400 })
  }
  aiProvider.providerName = input.providerName
  aiProvider.modelName = input.modelName
  aiProvider.baseUrl = input.baseUrl
  aiProvider.modelId = input.modelId
  aiProvider.secretId = input.secretId
    ? new Types.ObjectId(input.secretId)
    : null
  await aiProvider.save()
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
