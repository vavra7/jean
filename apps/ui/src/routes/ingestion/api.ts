import { config } from "@/shared/lib/config"
import type { UploadResponse } from "./types"

export function uploadFile(
  file: File,
  onProgress: (percent: number) => void
): Promise<UploadResponse> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open("POST", `${config.apiUrl}/ingestion`)
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText))
        return
      }
      let payload: { error?: string } | null
      try {
        payload = JSON.parse(xhr.responseText)
      } catch {
        payload = null
      }
      reject(new Error(payload?.error ?? "Request failed"))
    }
    xhr.onerror = () => reject(new Error("Upload failed"))
    xhr.onabort = () => reject(new Error("Upload aborted"))
    const form = new FormData()
    form.append("file", file)
    xhr.send(form)
  })
}
