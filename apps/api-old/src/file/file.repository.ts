import type { HydratedDocument } from "mongoose"
import type {
  DocumentAnalysis,
  DocumentKind
} from "../document-analysis/index.js"
import { FileModel } from "./file.model.js"
import type { File, FileCreate, FileDoc } from "./file.types.js"

export class FileRepository {
  public async create(data: FileCreate): Promise<File> {
    const doc = await FileModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<File[]> {
    const docs = await FileModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<File | null> {
    const doc = await FileModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateAnalysis(
    id: string,
    analysis: DocumentAnalysis
  ): Promise<File | null> {
    const doc = await FileModel.findByIdAndUpdate(
      id,
      { $set: { analysis } },
      { new: true }
    ).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<File | null> {
    const doc = await FileModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<FileDoc>): File {
    return {
      id: doc._id.toString(),
      name: doc.name,
      mimeType: doc.mimeType,
      size: doc.size,
      googleDriveFileId: doc.googleDriveFileId,
      analysis: doc.analysis
        ? {
            kind: doc.analysis.kind as DocumentKind,
            indexable: doc.analysis.indexable,
            text: doc.analysis.text ?? null
          }
        : null,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
