import { Types } from "mongoose"
import { encrypt } from "../../../shared/encryption.js"
import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import type { AiProviderDto } from "./types.js"
import type { CreateAiProviderInput } from "./validations.js"

export async function createAiProvider(
  input: CreateAiProviderInput
): Promise<AiProviderDto> {
  const providerId = new Types.ObjectId()
  const encrypted = encrypt(input.apiKey)
  const secret = await SecretModel.create({
    name: providerId.toString(),
    value: encrypted
  })
  const aiProvider = await AiProviderModel.create({
    _id: providerId,
    providerName: input.providerName,
    modelName: input.modelName,
    baseUrl: input.baseUrl,
    modelId: input.modelId,
    secretId: secret._id
  })
  return {
    id: aiProvider._id.toString(),
    providerName: aiProvider.providerName,
    modelName: aiProvider.modelName,
    baseUrl: aiProvider.baseUrl,
    modelId: aiProvider.modelId,
    createdAt: aiProvider.createdAt.toISOString(),
    updatedAt: aiProvider.updatedAt.toISOString()
  }
}
