import { useState } from "react"
import { accountingApi } from "@/lib/api"

type UploadStatus = "idle" | "uploading" | "success" | "error"

function fileKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`
}

function isPdf(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
}

function useGasUpload() {
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<UploadStatus>("idle")
  const [uploadedNames, setUploadedNames] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  function addFiles(incoming: File[]) {
    const pdfs = incoming.filter(isPdf)
    setFiles((current) => {
      const seen = new Set(current.map(fileKey))
      const next = [...current]
      for (const file of pdfs) {
        const key = fileKey(file)
        if (seen.has(key)) continue
        seen.add(key)
        next.push(file)
      }
      return next
    })
    setStatus("idle")
    setError(null)
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, position) => position !== index))
    setStatus("idle")
    setError(null)
  }

  function clear() {
    setFiles([])
    setUploadedNames([])
    setStatus("idle")
    setError(null)
  }

  async function upload() {
    if (files.length === 0 || status === "uploading") return
    setStatus("uploading")
    setError(null)
    setUploadedNames([])
    try {
      const names = await accountingApi.uploadGasReceipts(files)
      setUploadedNames(names)
      setFiles([])
      setStatus("success")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Upload failed")
      setStatus("error")
    }
  }

  return { files, status, uploadedNames, error, addFiles, removeFile, clear, upload }
}

export { useGasUpload }
