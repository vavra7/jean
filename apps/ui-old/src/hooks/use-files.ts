import { useEffect, useState } from "react"
import type { FileDto } from "@/lib/api"
import { ingestionApi } from "@/lib/api"

type FilesStatus = "loading" | "success" | "error"

function useFiles() {
  const [files, setFiles] = useState<FileDto[]>([])
  const [status, setStatus] = useState<FilesStatus>("loading")
  const [error, setError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setStatus("loading")
    ingestionApi
      .listFiles()
      .then((data) => {
        if (cancelled) return
        setFiles(data)
        setStatus("success")
      })
      .catch((reason) => {
        if (cancelled) return
        setError(reason instanceof Error ? reason.message : "Failed to fetch files")
        setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function removeFile(id: string): Promise<void> {
    setDeletingId(id)
    try {
      await ingestionApi.deleteFile(id)
      setFiles((current) => current.filter((file) => file.id !== id))
    } finally {
      setDeletingId((current) => (current === id ? null : current))
    }
  }

  return { files, status, error, deletingId, removeFile }
}

export { useFiles }