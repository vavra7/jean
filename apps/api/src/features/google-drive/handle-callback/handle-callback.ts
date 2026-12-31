import { OAuth2Client } from "google-auth-library"
import { config } from "../../../shared/config.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import { encrypt } from "../../../shared/utils/secret-encryption.js"
import type { HandleCallbackInput } from "./types.js"

export async function handleCallback(
  input: HandleCallbackInput
): Promise<void> {
  const client = new OAuth2Client({
    clientId: config.googleClientId,
    clientSecret: config.googleClientSecret,
    redirectUri: config.googleRedirectUri
  })
  const { tokens } = await client.getToken(input.code)
  if (!tokens.refresh_token) {
    throw new Error("No refresh token returned. Please retry authorization.")
  }
  await SecretModel.findOneAndUpdate(
    { name: "google-refresh-token" },
    {
      name: "google-refresh-token",
      value: encrypt(tokens.refresh_token)
    },
    { upsert: true }
  )
}
