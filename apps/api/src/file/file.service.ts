import type { FileRepository } from "./file.repository.js"
import type { File, FileCreate, FileDto } from "./file.types.js"

export class FileService {
  private readonly fileRepository: FileRepository

  constructor({ fileRepository }: { fileRepository: FileRepository }) {
    this.fileRepository = fileRepository
  }

  public async findAll(): Promise<FileDto[]> {
    const files = await this.fileRepository.findAll()
    return files.map(file => this.toDto(file))
  }

  public async findById(id: string): Promise<FileDto | null> {
    const file = await this.fileRepository.findById(id)
    return file ? this.toDto(file) : null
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
      createdAt: file.createdAt.toISOString(),
      updatedAt: file.updatedAt.toISOString()
    }
  }
}
