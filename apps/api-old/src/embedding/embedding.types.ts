import type { z } from "zod"
import { embeddingSchemas } from "./embedding.schemas.js"

// Data transfer objects

export type EmbeddingSearchBody = z.infer<typeof embeddingSchemas.search>

export interface EmbeddingMatchDto {
  fileId: string
  text: string
  score: number
}

// Domain objects

export interface EmbeddingChunk {
  text: string
  vector: number[]
}

export interface EmbeddingMatch {
  fileId: string
  text: string
  score: number
}
