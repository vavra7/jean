import { SecretModel } from "../../../shared/models/secret-model.js"
import { encrypt } from "../../../shared/utils/secret-encryption.js"
import { maskSecret } from "../../../shared/utils/secret-mask.js"
import type { CreateSecretInput, Secret } from "./types.js"

export async function createSecret(input: CreateSecretInput): Promise<Secret> {
  const existing = await SecretModel.findOne({ name: input.name })
  if (existing)
    throw Object.assign(new Error("Secret name must be unique"), {
      statusCode: 409
    })
  const secret = await SecretModel.create({
    name: input.name,
    value: encrypt(input.value)
  })
  return {
    id: secret._id.toString(),
    name: secret.name,
    value: maskSecret(input.value),
    createdAt: secret.createdAt.toISOString(),
    updatedAt: secret.updatedAt.toISOString()
  }
}
