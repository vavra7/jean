import { SecretModel } from "../../../shared/models/secret-model.js"
import { decrypt } from "../../../shared/utils/secret-encryption.js"
import { maskSecret } from "../../../shared/utils/secret-mask.js"
import type { Secret } from "./types.js"

export async function listSecrets(): Promise<Secret[]> {
  const secrets = await SecretModel.find().sort({ createdAt: 1 })
  return secrets.map(secret => {
    const value = decrypt(secret.value)
    return {
      id: secret._id.toString(),
      name: secret.name,
      value: maskSecret(value),
      createdAt: secret.createdAt.toISOString(),
      updatedAt: secret.updatedAt.toISOString()
    }
  })
}
