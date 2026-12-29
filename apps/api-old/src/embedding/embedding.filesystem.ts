import { existsSync } from "node:fs"
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import type { EmbeddingChunk, EmbeddingMatch } from "./embedding.types.js"

interface EmbeddingFile {
  fileId: string
  chunks: EmbeddingChunk[]
}

export class FilesystemVectorStore {
  private readonly dir: string

  constructor() {
    this.dir = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../embeddings"
    )
  }

  public async upsert(fileId: string, chunks: EmbeddingChunk[]): Promise<void> {
    await mkdir(this.dir, { recursive: true })
    const embeddingFile: EmbeddingFile = { fileId, chunks }
    await writeFile(
      resolve(this.dir, `${fileId}.json`),
      JSON.stringify(embeddingFile)
    )
  }

  public async search(
    queryVector: number[],
    limit: number
  ): Promise<EmbeddingMatch[]> {
    if (!existsSync(this.dir)) {
      return []
    }
    const names = await readdir(this.dir)
    const matches: EmbeddingMatch[] = []
    for (const name of names) {
      if (!name.endsWith(".json")) continue
      const raw = await readFile(resolve(this.dir, name), "utf8")
      const embeddingFile = JSON.parse(raw) as EmbeddingFile
      for (const chunk of embeddingFile.chunks) {
        matches.push({
          fileId: embeddingFile.fileId,
          text: chunk.text,
          score: computeSimilarity(queryVector, chunk.vector)
        })
      }
    }
    return matches.sort((a, b) => b.score - a.score).slice(0, limit)
  }
}

function computeSimilarity(a: number[], b: number[]): number {
  let dot = 0
  let normA = 0
  let normB = 0
  for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
    dot += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }
  if (normA === 0 || normB === 0) {
    return 0
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}
