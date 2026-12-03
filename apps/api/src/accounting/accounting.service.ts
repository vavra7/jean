import { createWriteStream, existsSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { basename, dirname, extname, join, resolve } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import type { MultipartFile } from '@fastify/multipart'

const tempDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../temp')

function availableName(name: string): string {
  if (!existsSync(join(tempDir, name))) return name
  const ext = extname(name)
  const stem = basename(name, ext)
  let suffix = 2
  let candidate = stem + '_' + suffix + ext
  while (existsSync(join(tempDir, candidate))) {
    suffix += 1
    candidate = stem + '_' + suffix + ext
  }
  return candidate
}

async function uploadGasReceipts(
  files: AsyncIterable<MultipartFile>,
): Promise<string[]> {
  await mkdir(tempDir, { recursive: true })
  const saved: string[] = []
  for await (const file of files) {
    if (!file.filename) continue
    const name = availableName(basename(file.filename))
    await pipeline(file.file, createWriteStream(join(tempDir, name)))
    saved.push(name)
  }
  return saved
}

export const accountingService = {
  uploadGasReceipts,
}
