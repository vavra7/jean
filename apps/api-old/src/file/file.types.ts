import type { Readable } from "node:stream"
import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type {
  DocumentAnalysis,
  DocumentAnalysisDto
} from "../document-analysis/index.js"
import type { fileSchema } from "./file.model.js"
import { fileSchemas } from "./file.schemas.js"

// Data transfer objects

export interface FileDto {
  id: string
  name: string
  mimeType: string
  size: number
  googleDriveFileId: string
  analysis: DocumentAnalysisDto | null
  createdAt: string
  updatedAt: string
}

export type FileIdParams = z.infer<typeof fileSchemas.idParams>

export interface FileDownload {
  stream: Readable
  name: string
  mimeType: string
  size: number
}

// Domain objects

export interface File {
  id: string
  name: string
  mimeType: string
  size: number
  googleDriveFileId: string
  analysis: DocumentAnalysis | null
  createdAt: Date
  updatedAt: Date
}

export interface FileCreate {
  name: string
  mimeType: string
  size: number
  googleDriveFileId: string
}

// Mongoose document

export type FileDoc = InferSchemaType<typeof fileSchema>
