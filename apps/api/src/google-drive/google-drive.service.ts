import type { Readable } from "node:stream"
import type { SecretService } from "../secret/secret.service.js"
import type { GoogleDriveClient } from "./google-drive.client.js"
import type {
  GoogleDriveAuthUrlDto,
  GoogleDriveStatusDto
} from "./google-drive.types.js"

export class GoogleDriveService {
  private readonly secretService: SecretService
  private readonly googleDriveClient: GoogleDriveClient

  constructor({
    googleDriveClient,
    secretService
  }: {
    googleDriveClient: GoogleDriveClient
    secretService: SecretService
  }) {
    this.secretService = secretService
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
    await this.secretService.upsert({
      name: "google-refresh-token",
      value: credentials.refresh_token
    })
  }

  public async getStatus(): Promise<GoogleDriveStatusDto> {
    const refreshToken = await this.secretService.getByName(
      "google-refresh-token"
    )
    if (!refreshToken) return { connected: false }
    const isConnected = await this.googleDriveClient.isTokenValid(refreshToken)
    return { connected: isConnected }
  }

  /** @internal */
  public async upload(filePath: string, mimeType: string): Promise<string> {
    const refreshToken = await this.getRefreshToken()
    const folderId = await this.googleDriveClient.getOrCreateFolder(
      refreshToken,
      "/_jean"
    )
    return this.googleDriveClient.uploadFile(
      refreshToken,
      filePath,
      mimeType,
      folderId
    )
  }

  /** @internal */
  public async download(fileId: string): Promise<Readable> {
    const refreshToken = await this.getRefreshToken()
    return this.googleDriveClient.downloadFile(refreshToken, fileId)
  }

  /** @internal */
  public async delete(fileId: string): Promise<void> {
    const refreshToken = await this.getRefreshToken()
    const isPresent = await this.googleDriveClient.isFilePresent(
      refreshToken,
      fileId
    )
    if (isPresent) {
      await this.googleDriveClient.deleteFile(refreshToken, fileId)
    }
  }

  private async getRefreshToken(): Promise<string> {
    const refreshToken = await this.secretService.getByName(
      "google-refresh-token"
    )
    if (!refreshToken) {
      throw new Error(
        "No google token stored. Authorize first via /google-drive/auth-url and /google-drive/auth-callback."
      )
    }
    return refreshToken
  }
}
