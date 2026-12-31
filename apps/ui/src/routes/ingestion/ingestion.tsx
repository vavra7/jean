import { cn } from "cn"
import { CheckIcon, UploadIcon, XIcon } from "lucide-react"
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent
} from "react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/shared/components/card"
import { Progress } from "@/shared/components/progress"
import { Spinner } from "@/shared/components/spinner"

import { useIngestionUploads } from "./hooks"

export function IngestionPage() {
  const { uploads, addFiles } = useIngestionUploads()
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    addFiles(Array.from(event.dataTransfer.files))
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      fileInputRef.current?.click()
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(Array.from(event.target.files ?? []))
    event.target.value = ""
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Ingestion</h1>
      <div
        role="button"
        tabIndex={0}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-8 text-center transition-colors",
          isDragging ? "border-primary bg-muted" : "border-border bg-background"
        )}
      >
        <UploadIcon className="size-8 text-muted-foreground" />
        <p className="text-sm font-medium">
          Drop files here or click to browse
        </p>
        <p className="text-sm text-muted-foreground">
          Files are uploaded in parallel to the ingestion endpoint
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleInputChange}
        />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Uploads</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {uploads.length === 0 && (
            <p className="text-sm text-muted-foreground">No uploads yet</p>
          )}
          {uploads.map(item => (
            <div key={item.id} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm">{item.file.name}</span>
                {item.status === "uploading" && <Spinner />}
                {item.status === "done" && (
                  <CheckIcon className="size-4 text-muted-foreground" />
                )}
                {item.status === "error" && (
                  <XIcon className="size-4 text-destructive" />
                )}
              </div>
              <Progress value={item.progress} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
