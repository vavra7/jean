import { Annotation, END, START, StateGraph } from "@langchain/langgraph"
import { pdf } from "pdf-to-img"
import type { AiClientService } from "../ai-client/index.js"
import { AiProviderKind } from "../ai-provider/index.js"
import { DocumentKind } from "./document-analysis.enums.js"
import type {
  DocumentAnalysis,
  DocumentAnalysisInput
} from "./document-analysis.types.js"

const State = Annotation.Root({
  mimeType: Annotation<string>(),
  buffer: Annotation<Buffer>(),
  image: Annotation<Buffer | null>(),
  text: Annotation<string | null>(),
  analysis: Annotation<DocumentAnalysis | null>()
})

const UNSUPPORTED_ANALYSIS: DocumentAnalysis = {
  kind: DocumentKind.Other,
  indexable: false,
  text: null
}

export class DocumentAnalysisService {
  private readonly aiClientService: AiClientService
  private readonly graph

  constructor({ aiClientService }: { aiClientService: AiClientService }) {
    this.aiClientService = aiClientService
    this.graph = new StateGraph(State)
      .addNode("extract", this.extract.bind(this))
      .addNode("classify", this.classify.bind(this))
      .addEdge(START, "extract")
      .addEdge("extract", "classify")
      .addEdge("classify", END)
      .compile()
  }

  public async analyze(
    input: DocumentAnalysisInput
  ): Promise<DocumentAnalysis> {
    const result = await this.graph.invoke({
      mimeType: input.mimeType,
      buffer: input.buffer,
      image: null,
      text: null,
      analysis: null
    })
    return result.analysis ?? UNSUPPORTED_ANALYSIS
  }

  private async extract(
    state: typeof State.State
  ): Promise<Partial<typeof State.State>> {
    if (state.mimeType === "text/plain") {
      return { text: state.buffer.toString("utf8") }
    }
    if (state.mimeType === "application/pdf") {
      const document = await pdf(state.buffer, {
        format: "jpeg",
        scale: 2,
        docInitParams: { verbosity: 0 }
      })
      try {
        const image = await document.getPage(1)
        return { image }
      } finally {
        await document.destroy()
      }
    }
    if (state.mimeType.startsWith("image/")) {
      return { image: state.buffer }
    }
    return { analysis: UNSUPPORTED_ANALYSIS }
  }

  private async classify(
    state: typeof State.State
  ): Promise<{ analysis: DocumentAnalysis }> {
    if (state.analysis) {
      return { analysis: state.analysis }
    }
    if (state.text !== null) {
      return {
        analysis: { kind: DocumentKind.Text, indexable: true, text: state.text }
      }
    }
    const image = state.image
    if (!image) {
      return { analysis: UNSUPPORTED_ANALYSIS }
    }
    const imageType =
      state.mimeType === "application/pdf" ? "image/jpeg" : state.mimeType
    const dataUrl = `data:${imageType};base64,${image.toString("base64")}`
    const response = await this.aiClientService.chat(AiProviderKind.Vision, [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: 'Classify this document. Answer ONLY with JSON: {"kind":"RECEIPT"|"TEXT"|"IMAGE","text":"extracted text if readable"}'
          },
          { type: "image_url", image_url: { url: dataUrl } }
        ]
      }
    ])
    let parsed: { kind?: string; text?: string | null }
    try {
      parsed = JSON.parse(response) as { kind?: string; text?: string | null }
    } catch {
      return { analysis: UNSUPPORTED_ANALYSIS }
    }
    const fromPdf = state.mimeType === "application/pdf"
    if (parsed.kind === "RECEIPT") {
      return {
        analysis: { kind: DocumentKind.Receipt, indexable: false, text: null }
      }
    }
    if (parsed.kind === "TEXT" && fromPdf) {
      const text = parsed.text ?? null
      return {
        analysis: {
          kind: DocumentKind.PdfText,
          indexable: text !== null && text.trim().length > 0,
          text
        }
      }
    }
    if (parsed.kind === "TEXT") {
      return {
        analysis: { kind: DocumentKind.Image, indexable: false, text: null }
      }
    }
    if (parsed.kind === "IMAGE" && fromPdf) {
      return {
        analysis: { kind: DocumentKind.PdfImage, indexable: false, text: null }
      }
    }
    return { analysis: UNSUPPORTED_ANALYSIS }
  }
}
