import { randomUUID } from "node:crypto"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import type { IngestInput, IngestOutput } from "./types.js"

export async function ingest(input: IngestInput): Promise<IngestOutput> {
  const tempDir = path.resolve(import.meta.dirname, "../../../../temp")
  await mkdir(tempDir, { recursive: true })
  const safeFilename = input.filename.replace(/[^a-zA-Z0-9._-]/g, "_")
  const filename = `${randomUUID()}-${safeFilename}`
  await writeFile(path.join(tempDir, filename), input.data)
  return { filename }
}
