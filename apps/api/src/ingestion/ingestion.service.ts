import { existsSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
import { basename, dirname, extname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import type { GoogleDriveService } from "../google-drive/index.js"
import type { IngestionDto } from "./ingestion.types.js"

export class IngestionService {
  private readonly tempDir: string
  private readonly googleDriveService: GoogleDriveService

  constructor({
    googleDriveService
  }: {
    googleDriveService: GoogleDriveService
  }) {
    this.googleDriveService = googleDriveService
    this.tempDir = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../temp"
    )
  }

  public async ingest(file: {
    filename: string
    buffer: Buffer
  }): Promise<IngestionDto> {
    await mkdir(this.tempDir, { recursive: true })
    const name = this.resolveTempName(basename(file.filename))
    const filePath = join(this.tempDir, name)
    await writeFile(filePath, file.buffer)
    await this.googleDriveService.upload(filePath)
    return { file: name }
  }

  private resolveTempName(name: string): string {
    if (!existsSync(join(this.tempDir, name))) return name
    const ext = extname(name)
    const stem = basename(name, ext)
    let suffix = 2
    let candidate = `${stem}_${suffix}${ext}`
    while (existsSync(join(this.tempDir, candidate))) {
      suffix += 1
      candidate = `${stem}_${suffix}${ext}`
    }
    return candidate
  }
}
