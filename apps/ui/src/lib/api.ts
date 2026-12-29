const apiBase = import.meta.env.VITE_API_URL ?? "http://localhost:3000"

type IngestOptions = {
  onProgress?: (percent: number) => void
}

function ingest(file: File, options: IngestOptions = {}): Promise<string> {
  return new Promise((resolve, reject) => {
    const form = new FormData()
    form.append("file", file)

    const request = new XMLHttpRequest()
    request.open("POST", `${apiBase}/ingestion`)

    request.upload.onprogress = (event) => {
      if (!event.lengthComputable) return
      options.onProgress?.(Math.round((event.loaded / event.total) * 100))
    }

    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        try {
          const data = JSON.parse(request.responseText) as { file: string }
          options.onProgress?.(100)
          resolve(data.file)
        } catch {
          reject(new Error("Invalid response"))
        }
        return
      }
      reject(new Error(request.responseText || `Upload failed with status ${request.status}`))
    }

    request.onerror = () => reject(new Error("Upload failed"))
    request.send(form)
  })
}

export interface FileDto {
  id: string
  name: string
  mimeType: string
  size: number
  googleDriveFileId: string
  createdAt: string
  updatedAt: string
}

async function listFiles(): Promise<FileDto[]> {
  const response = await fetch(`${apiBase}/files`)
  if (!response.ok) {
    throw new Error(`Failed to fetch files with status ${response.status}`)
  }
  return (await response.json()) as FileDto[]
}

function downloadFileUrl(id: string): string {
  return `${apiBase}/files/${id}/download`
}

async function deleteFile(id: string): Promise<void> {
  const response = await fetch(`${apiBase}/files/${id}`, { method: "DELETE" })
  if (!response.ok) {
    throw new Error(`Failed to delete file with status ${response.status}`)
  }
}

export const ingestionApi = {
  ingest,
  listFiles,
  downloadFileUrl,
  deleteFile,
}

export interface AiProviderDto {
  id: string
  name: string
  kind: string
  baseUrl: string
  secretId: string
  modelId: string
}

async function listAiProviders(): Promise<AiProviderDto[]> {
  const response = await fetch(`${apiBase}/ai-providers`)
  if (!response.ok) {
    throw new Error(`Failed to fetch AI providers with status ${response.status}`)
  }
  return (await response.json()) as AiProviderDto[]
}

const aiChatSocketUrl = `${apiBase.replace(/^http/, "ws")}/ai-chat`

export const aiApi = {
  listAiProviders,
}

export { aiChatSocketUrl }
