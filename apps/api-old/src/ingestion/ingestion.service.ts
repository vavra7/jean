import { existsSync } from "node:fs"
import { mkdir, rm, writeFile } from "node:fs/promises"
import { basename, dirname, extname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { fileTypeFromBuffer } from "file-type"
import mime from "mime"
import type { AiClientService } from "../ai-client/index.js"
import { AiProviderKind } from "../ai-provider/index.js"
import type { DocumentAnalysisService } from "../document-analysis/index.js"
import type { EmbeddingService } from "../embedding/index.js"
import type { FileRepository, FileService } from "../file/index.js"
import type { GoogleDriveService } from "../google-drive/index.js"
import type { IngestionDto } from "./ingestion.types.js"

export class IngestionService {
  private readonly aiClientService: AiClientService
  private readonly documentAnalysisService: DocumentAnalysisService
  private readonly embeddingService: EmbeddingService
  private readonly fileRepository: FileRepository
  private readonly fileService: FileService
  private readonly googleDriveService: GoogleDriveService
  private readonly tempDir: string

  constructor({
    aiClientService,
    documentAnalysisService,
    embeddingService,
    fileRepository,
    fileService,
    googleDriveService
  }: {
    aiClientService: AiClientService
    documentAnalysisService: DocumentAnalysisService
    embeddingService: EmbeddingService
    fileRepository: FileRepository
    fileService: FileService
    googleDriveService: GoogleDriveService
  }) {
    this.aiClientService = aiClientService
    this.documentAnalysisService = documentAnalysisService
    this.embeddingService = embeddingService
    this.fileRepository = fileRepository
    this.fileService = fileService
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
    const mimeType = await this.resolveMimeType(file.filename, file.buffer)
    await mkdir(this.tempDir, { recursive: true })
    const name = this.resolveTempName(basename(file.filename))
    const filePath = join(this.tempDir, name)
    await writeFile(filePath, file.buffer)
    const googleDriveFileId = await this.googleDriveService.upload(
      filePath,
      mimeType
    )
    const createdFile = await this.fileService.create({
      name: file.filename,
      mimeType,
      size: file.buffer.length,
      googleDriveFileId
    })
    const analysis = await this.documentAnalysisService.analyze({
      mimeType,
      buffer: file.buffer
    })
    await this.fileRepository.updateAnalysis(createdFile.id, analysis)
    if (
      analysis.indexable &&
      analysis.text &&
      (await this.aiClientService.hasProvider(AiProviderKind.Embedding))
    ) {
      await this.embeddingService.index(createdFile.id, analysis.text)
    }
    await rm(filePath)
    return { file: name }
  }

  /**
   * `mime` derives the type from the filename extension; `file-type` detects
   * binary formats via magic bytes (blind to text — no signature). Both are
   * cross-checked: a mismatch means the extension lies about the content.
   */
  private async resolveMimeType(
    filename: string,
    buffer: Buffer
  ): Promise<string> {
    const extensionType = mime.getType(filename)
    const detected = await fileTypeFromBuffer(buffer)
    if (extensionType && detected && detected.mime !== extensionType) {
      throw new Error(
        `File extension does not match content: expected ${extensionType}, detected ${detected.mime}`
      )
    }
    return extensionType ?? detected?.mime ?? "application/octet-stream"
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
