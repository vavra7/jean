import { useState } from "react"
import { toast } from "sonner"

import { uploadFile } from "./api"
import type { UploadItem } from "./types"

export function useIngestionUploads() {
  const [uploads, setUploads] = useState<UploadItem[]>([])

  function updateItem(id: string, patch: Partial<UploadItem>) {
    setUploads(items =>
      items.map(item => (item.id === id ? { ...item, ...patch } : item))
    )
  }

  async function upload(item: UploadItem) {
    try {
      await uploadFile(item.file, percent =>
        updateItem(item.id, { progress: percent })
      )
      updateItem(item.id, { status: "done", progress: 100 })
      toast.success(`${item.file.name} uploaded`)
    } catch (error) {
      updateItem(item.id, { status: "error" })
      toast.error(error instanceof Error ? error.message : "Upload failed")
    }
  }

  function addFiles(files: File[]) {
    if (files.length === 0) {
      return
    }
    const items: UploadItem[] = files.map(file => ({
      id: crypto.randomUUID(),
      file,
      status: "uploading",
      progress: 0
    }))
    setUploads(current => [...current, ...items])
    for (const item of items) {
      void upload(item)
    }
  }

  return { uploads, addFiles }
}
