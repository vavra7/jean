import { SecretModel } from "../../../shared/models/secret-model.js"
import { decrypt } from "../../../shared/utils/secret-encryption.js"
import { maskSecret } from "../../../shared/utils/secret-mask.js"
import type { Secret } from "./types.js"

export async function getSecret(id: string): Promise<Secret> {
  const secret = await SecretModel.findById(id)
  if (!secret)
    throw Object.assign(new Error("Secret not found"), { statusCode: 404 })
  const value = decrypt(secret.value)
  return {
    id: secret._id.toString(),
    name: secret.name,
    value: maskSecret(value),
    createdAt: secret.createdAt.toISOString(),
    updatedAt: secret.updatedAt.toISOString()
  }
}
