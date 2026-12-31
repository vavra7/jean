export type UploadItem = {
  id: string
  file: File
  status: "uploading" | "done" | "error"
  progress: number
}

export type UploadResponse = {
  filename: string
}
