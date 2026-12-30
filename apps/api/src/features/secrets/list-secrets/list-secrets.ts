import { decrypt } from "../../../shared/encryption.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import type { SecretDto } from "./types.js"

export async function listSecrets(): Promise<SecretDto[]> {
  const secrets = await SecretModel.find().sort({ createdAt: 1 })
  return secrets.map(secret => {
    const value = decrypt(secret.value)
    const mask = value.length > 4 ? "*".repeat(4) + value.slice(-4) : "*"
    return {
      id: secret._id.toString(),
      name: secret.name,
      value: mask,
      createdAt: secret.createdAt.toISOString(),
      updatedAt: secret.updatedAt.toISOString()
    }
  })
}
