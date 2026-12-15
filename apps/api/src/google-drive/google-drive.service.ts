import { existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import type { TokenService } from "../token/token.service.js"
import type { GoogleDriveClient } from "./google-drive.client.js"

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

  public getAuthUrl(): string {
    return this.googleDriveClient.getAuthUrl()
  }

  public async exchangeCode(code: string): Promise<void> {
    const refreshToken = await this.googleDriveClient.exchangeCode(code)
    await this.tokenService.upsert({
      name: "google-refresh-token",
      value: refreshToken
    })
  }

  public async isConnected(): Promise<boolean> {
    const refreshToken = await this.tokenService.getSecretByName(
      "google-refresh-token"
    )
    if (!refreshToken) return false
    return this.googleDriveClient.isTokenValid(refreshToken)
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
        "No google token stored. Authorize first via /google-drive/auth-url and /google-drive/auth/callback."
      )
    }
    return this.googleDriveClient.uploadFile(
      refreshToken,
      filePath,
      "text/plain"
    )
  }
}
