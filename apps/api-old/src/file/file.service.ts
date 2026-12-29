import type { GoogleDriveService } from "../google-drive/index.js"
import type { FileRepository } from "./file.repository.js"
import type { File, FileCreate, FileDownload, FileDto } from "./file.types.js"

export class FileService {
  private readonly fileRepository: FileRepository
  private readonly googleDriveService: GoogleDriveService

  constructor({
    fileRepository,
    googleDriveService
  }: {
    fileRepository: FileRepository
    googleDriveService: GoogleDriveService
  }) {
    this.fileRepository = fileRepository
    this.googleDriveService = googleDriveService
  }

  public async findAll(): Promise<FileDto[]> {
    const files = await this.fileRepository.findAll()
    return files.map(file => this.toDto(file))
  }

  public async findById(id: string): Promise<FileDto | null> {
    const file = await this.fileRepository.findById(id)
    return file ? this.toDto(file) : null
  }

  public async download(id: string): Promise<FileDownload | null> {
    const file = await this.fileRepository.findById(id)
    if (!file) return null
    const stream = await this.googleDriveService.download(
      file.googleDriveFileId
    )
    return { stream, name: file.name, mimeType: file.mimeType, size: file.size }
  }

  public async deleteById(id: string): Promise<FileDto | null> {
    const file = await this.fileRepository.findById(id)
    if (!file) return null
    await this.googleDriveService.delete(file.googleDriveFileId)
    const deleted = await this.fileRepository.deleteById(id)
    return deleted ? this.toDto(deleted) : null
  }

  /** @internal */
  public async create(data: FileCreate): Promise<File> {
    return this.fileRepository.create(data)
  }

  private toDto(file: File): FileDto {
    return {
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
      size: file.size,
      googleDriveFileId: file.googleDriveFileId,
      analysis: file.analysis,
      createdAt: file.createdAt.toISOString(),
      updatedAt: file.updatedAt.toISOString()
    }
  }
}
