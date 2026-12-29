import { asClass, type AwilixContainer } from "awilix"
import { DocumentAnalysisService } from "./document-analysis.service.js"

export { DocumentAnalysisService }
export type { DocumentKind } from "./document-analysis.enums.js"
export type {
  DocumentAnalysis,
  DocumentAnalysisDto,
  DocumentAnalysisInput
} from "./document-analysis.types.js"

export function registerDocumentAnalysis(container: AwilixContainer): void {
  container.register({
    documentAnalysisService: asClass(DocumentAnalysisService).scoped()
  })
}
