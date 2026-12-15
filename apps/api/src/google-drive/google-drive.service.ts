import { existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import type { TokenService } from "../token/token.service.js"
import type { GoogleDriveClient } from "./google-drive.client.js"
import type {
  GoogleDriveAuthUrlDto,
  GoogleDriveStatusDto
} from "./google-drive.types.js"

export class GoogleDriveService {
  private readonly tokenService: TokenService
  private readonly googleDriveClient: GoogleDriveClient

  constructor({
    googleDriveClient,
    tokenService
  }: {
    googleDriveClient: GoogleDriveClient
    tokenService: TokenService
  }) {
    this.tokenService = tokenService
    this.googleDriveClient = googleDriveClient
  }

  public getAuthUrl(): GoogleDriveAuthUrlDto {
    return { authUrl: this.googleDriveClient.getAuthUrl() }
  }

  public async handleCallback(code: string): Promise<void> {
    const credentials = await this.googleDriveClient.exchangeCode(code)
    if (!credentials.refresh_token) {
      throw new Error("No refresh token returned. Please retry authorization.")
    }
    await this.tokenService.upsert({
      name: "google-refresh-token",
      value: credentials.refresh_token
    })
  }

  public async getStatus(): Promise<GoogleDriveStatusDto> {
    const refreshToken = await this.tokenService.getSecretByName(
      "google-refresh-token"
    )
    if (!refreshToken) return { connected: false }
    const isConnected = await this.googleDriveClient.isTokenValid(refreshToken)
    return { connected: isConnected }
  }

  public async upload(): Promise<string> {
    const filePath = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../temp/test.txt"
    )
    if (!existsSync(filePath)) throw new Error(`File not found: ${filePath}`)
    const refreshToken = await this.tokenService.getSecretByName(
      "google-refresh-token"
    )
    if (!refreshToken) {
      throw new Error(
        "No google token stored. Authorize first via /google-drive/auth-url and /google-drive/auth-callback."
      )
    }
    return this.googleDriveClient.uploadFile(
      refreshToken,
      filePath,
      "text/plain"
    )
  }
}
