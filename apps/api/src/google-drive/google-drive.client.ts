import { createReadStream } from "node:fs"
import { basename } from "node:path"
import { drive_v3, google } from "googleapis"
import { config } from "../config/index.js"

export class GoogleDriveClient {
  public getAuthUrl(): string {
    return this.createAuthClient().generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: ["https://www.googleapis.com/auth/drive"]
    })
  }

  public async exchangeCode(code: string): Promise<string> {
    const { tokens } = await this.createAuthClient().getToken(code.trim())
    if (!tokens.refresh_token) {
      throw new Error(
        "No refresh token returned. Revoke app access at https://myaccount.google.com/permissions and retry."
      )
    }
    return tokens.refresh_token
  }

  public async isTokenValid(refreshToken: string): Promise<boolean> {
    try {
      const drive = this.createDriveClient(refreshToken)
      await drive.about.get({ fields: "user" })
      return true
    } catch {
      return false
    }
  }

  public async uploadFile(
    refreshToken: string,
    filePath: string,
    mimeType: string
  ): Promise<string> {
    const drive = this.createDriveClient(refreshToken)
    const { data } = await drive.files.create({
      requestBody: { name: basename(filePath) },
      media: { mimeType, body: createReadStream(filePath) },
      fields: "id"
    })
    if (!data.id) throw new Error("Google Drive upload returned no file id")
    return data.id
  }

  private createAuthClient(): InstanceType<typeof google.auth.OAuth2> {
    return new google.auth.OAuth2({
      clientId: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      redirectUri: "http://localhost"
    })
  }

  private createDriveClient(refreshToken: string): drive_v3.Drive {
    const auth = this.createAuthClient()
    auth.setCredentials({ refresh_token: refreshToken })
    return google.drive({ version: "v3", auth })
  }
}
