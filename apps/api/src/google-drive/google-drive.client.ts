import { createReadStream } from "node:fs"
import { basename } from "node:path"
import type { Readable } from "node:stream"
import { type Auth, drive_v3, google } from "googleapis"
import { config } from "../config/index.js"

export class GoogleDriveClient {
  public getAuthUrl(): string {
    const url = this.getOAuthClient().generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: ["https://www.googleapis.com/auth/drive"]
    })
    return url
  }

  public async exchangeCode(code: string): Promise<Auth.Credentials> {
    const { tokens } = await this.getOAuthClient().getToken(code)
    return tokens
  }

  public async isTokenValid(refreshToken: string): Promise<boolean> {
    try {
      const drive = this.getDriver(refreshToken)
      await drive.about.get({ fields: "user" })
      return true
    } catch {
      return false
    }
  }

  public async uploadFile(
    refreshToken: string,
    filePath: string,
    mimeType: string,
    folderId: string
  ): Promise<string> {
    const drive = this.getDriver(refreshToken)
    const { data } = await drive.files.create({
      requestBody: {
        name: basename(filePath),
        parents: [folderId]
      },
      media: { mimeType, body: createReadStream(filePath) },
      fields: "id"
    })
    if (!data.id) throw new Error("Google Drive upload returned no file id")
    return data.id
  }

  public async downloadFile(
    refreshToken: string,
    fileId: string
  ): Promise<Readable> {
    const drive = this.getDriver(refreshToken)
    const { data } = await drive.files.get(
      { fileId, alt: "media" },
      { responseType: "stream" }
    )
    return data
  }

  public async isFilePresent(
    refreshToken: string,
    fileId: string
  ): Promise<boolean> {
    const drive = this.getDriver(refreshToken)
    try {
      await drive.files.get({ fileId, fields: "id" })
      return true
    } catch {
      return false
    }
  }

  public async getOrCreateFolder(
    refreshToken: string,
    path: string
  ): Promise<string> {
    const drive = this.getDriver(refreshToken)
    let parentId = "root"
    let folderId = parentId
    for (const name of path.split("/").filter(Boolean)) {
      const { data } = await drive.files.list({
        q: `name = '${name}' and mimeType = 'application/vnd.google-apps.folder' and '${parentId}' in parents and trashed = false`,
        fields: "files(id)",
        pageSize: 1
      })
      const existingId = data.files?.[0]?.id
      if (existingId) {
        folderId = existingId
      } else {
        const { data: created } = await drive.files.create({
          requestBody: {
            name,
            mimeType: "application/vnd.google-apps.folder",
            parents: [parentId]
          },
          fields: "id"
        })
        if (!created.id)
          throw new Error("Google Drive folder creation returned no folder id")
        folderId = created.id
      }
      parentId = folderId
    }
    return folderId
  }

  public async deleteFile(refreshToken: string, fileId: string): Promise<void> {
    const drive = this.getDriver(refreshToken)
    await drive.files.delete({ fileId })
  }

  private getOAuthClient(): InstanceType<typeof google.auth.OAuth2> {
    return new google.auth.OAuth2({
      clientId: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      redirectUri: "http://localhost"
    })
  }

  private getDriver(refreshToken: string): drive_v3.Drive {
    const oAuthClient = this.getOAuthClient()
    oAuthClient.setCredentials({ refresh_token: refreshToken })
    return google.drive({ version: "v3", auth: oAuthClient })
  }
}
