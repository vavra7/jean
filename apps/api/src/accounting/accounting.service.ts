import { createWriteStream, existsSync } from 'node:fs'
import { mkdir, rename } from 'node:fs/promises'
import { basename, dirname, extname, join, resolve } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'
import type { MultipartFile } from '@fastify/multipart'
import { receiptDate } from './receipt-date.js'

const tempDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../temp')

function availableTempName(name: string, sourceName?: string): string {
  if (name === sourceName || !existsSync(join(tempDir, name))) return name
  const ext = extname(name)
  const stem = basename(name, ext)
  let suffix = 2
  let candidate = `${stem}_${suffix}${ext}`
  while (candidate !== sourceName && existsSync(join(tempDir, candidate))) {
    suffix += 1
    candidate = `${stem}_${suffix}${ext}`
  }
  return candidate
}

async function renameReceipt(name: string): Promise<string> {
  if (extname(name).toLowerCase() !== '.pdf') return name
  const date = await receiptDate.extract(join(tempDir, name))
  if (!date) return name
  const stamp = date.replace(/-/g, '')
  const nextName = availableTempName(`${stamp}_benzin.pdf`, name)
  await rename(join(tempDir, name), join(tempDir, nextName))
  return nextName
}

async function uploadGasReceipts(
  files: AsyncIterable<MultipartFile>,
): Promise<string[]> {
  await mkdir(tempDir, { recursive: true })
  const saved: string[] = []
  for await (const file of files) {
    if (!file.filename) continue
    const name = availableTempName(basename(file.filename))
    await pipeline(file.file, createWriteStream(join(tempDir, name)))
    saved.push(await renameReceipt(name))
  }
  return saved
}

export const accountingService = {
  uploadGasReceipts,
}
