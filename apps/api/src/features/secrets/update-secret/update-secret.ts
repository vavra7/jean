import { SecretModel } from "../../../shared/models/secret-model.js"
import { encrypt } from "../../../shared/utils/secret-encryption.js"
import { maskSecret } from "../../../shared/utils/secret-mask.js"
import type { Secret, UpdateSecretInput } from "./types.js"

export async function updateSecret(
  id: string,
  input: UpdateSecretInput
): Promise<Secret> {
  const secret = await SecretModel.findById(id)
  if (!secret)
    throw Object.assign(new Error("Secret not found"), { statusCode: 404 })
  const existing = await SecretModel.findOne({
    name: input.name,
    _id: { $ne: secret._id }
  })
  if (existing)
    throw Object.assign(new Error("Secret name must be unique"), {
      statusCode: 409
    })
  secret.name = input.name
  secret.value = encrypt(input.value)
  await secret.save()
  return {
    id: secret._id.toString(),
    name: secret.name,
    value: maskSecret(input.value),
    createdAt: secret.createdAt.toISOString(),
    updatedAt: secret.updatedAt.toISOString()
  }
}
