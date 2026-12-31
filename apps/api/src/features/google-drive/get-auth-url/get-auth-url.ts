import { OAuth2Client } from "google-auth-library"
import { config } from "../../../shared/config.js"
import type { AuthUrl } from "./types.js"

export async function getAuthUrl(): Promise<AuthUrl> {
  const client = new OAuth2Client({
    clientId: config.googleClientId,
    clientSecret: config.googleClientSecret,
    redirectUri: config.googleRedirectUri
  })
  const url = client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: ["https://www.googleapis.com/auth/drive"]
  })
  return { url }
}
