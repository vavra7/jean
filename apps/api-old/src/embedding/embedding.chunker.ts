const MAX_CHUNK_LENGTH = 1000

export function chunkText(text: string): string[] {
  const paragraphs = text.split(/\n\s*\n/)
  const chunks: string[] = []
  let current = ""
  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim()
    if (!trimmed) continue
    if (current && current.length + trimmed.length + 2 > MAX_CHUNK_LENGTH) {
      chunks.push(current)
      current = trimmed
    } else {
      current = current ? `${current}\n\n${trimmed}` : trimmed
    }
  }
  if (current) chunks.push(current)
  return chunks
}
