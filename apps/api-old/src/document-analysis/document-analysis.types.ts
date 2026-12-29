import type { DocumentKind } from "./document-analysis.enums.js"

// Data transfer objects

export interface DocumentAnalysisDto {
  kind: DocumentKind
  indexable: boolean
  text: string | null
}

// Domain objects

export interface DocumentAnalysis {
  kind: DocumentKind
  indexable: boolean
  text: string | null
}

export interface DocumentAnalysisInput {
  mimeType: string
  buffer: Buffer
}
