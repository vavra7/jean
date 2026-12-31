import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import { SecretModel } from "../../../shared/models/secret-model.js"

export async function deleteSecret(id: string): Promise<void> {
  const secret = await SecretModel.findById(id)
  if (!secret)
    throw Object.assign(new Error("Secret not found"), { statusCode: 404 })
  const inUse = await AiProviderModel.findOne({ secretId: secret._id })
  if (inUse)
    throw Object.assign(new Error("Secret is in use by an ai provider"), {
      statusCode: 409
    })
  await SecretModel.deleteOne({ _id: secret._id })
}
