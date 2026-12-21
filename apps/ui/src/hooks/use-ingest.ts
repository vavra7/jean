import { useState } from "react"
import { ingestionApi } from "@/lib/api"

type UploadStatus = "idle" | "uploading" | "success" | "error"

function useIngest() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<UploadStatus>("idle")
  const [progress, setProgress] = useState(0)
  const [uploadedName, setUploadedName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function selectFile(next: File) {
    setFile(next)
    setStatus("idle")
    setProgress(0)
    setError(null)
  }

  function removeFile() {
    setFile(null)
    setStatus("idle")
    setProgress(0)
    setError(null)
  }

  function clear() {
    setFile(null)
    setUploadedName(null)
    setStatus("idle")
    setProgress(0)
    setError(null)
  }

  async function ingest() {
    if (!file || status === "uploading") return
    setStatus("uploading")
    setProgress(0)
    setError(null)
    setUploadedName(null)
    try {
      const name = await ingestionApi.ingest(file, {
        onProgress: setProgress,
      })
      setUploadedName(name)
      setFile(null)
      setStatus("success")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed")
      setStatus("error")
    }
  }

  return {
    file,
    status,
    progress,
    uploadedName,
    error,
    selectFile,
    removeFile,
    clear,
    ingest,
  }
}

export { useIngest }
