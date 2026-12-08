const apiBase = import.meta.env.VITE_API_URL ?? "http://localhost:3000"

async function uploadGasReceipts(files: File[]): Promise<string[]> {
  const form = new FormData()
  for (const file of files) form.append("files", file)
  const response = await fetch(`${apiBase}/accounting/gas`, {
    method: "POST",
    body: form,
  })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Upload failed with status ${response.status}`)
  }
  const data = (await response.json()) as { files: string[] }
  return data.files
}

export const accountingApi = { uploadGasReceipts }
