import { OAuth2Client } from "google-auth-library"
import { google } from "googleapis"
import { config } from "../../../shared/config.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import { decrypt } from "../../../shared/utils/secret-encryption.js"
import type { DriveStatus } from "./types.js"

export async function getDriveStatus(): Promise<DriveStatus> {
  const secret = await SecretModel.findOne({ name: "google-refresh-token" })
  if (!secret) {
    return { connected: false }
  }
  try {
    const refreshToken = decrypt(secret.value)
    const oAuthClient = new OAuth2Client({
      clientId: config.googleClientId,
      clientSecret: config.googleClientSecret,
      redirectUri: config.googleRedirectUri
    })
    oAuthClient.setCredentials({ refresh_token: refreshToken })
    const drive = google.drive({ version: "v3", auth: oAuthClient })
    await drive.about.get({ fields: "user" })
    return { connected: true }
  } catch {
    return { connected: false }
  }
}
