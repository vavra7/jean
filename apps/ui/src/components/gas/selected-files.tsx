import { FileTextIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type SelectedFilesProps = {
  files: File[]
  onRemove: (index: number) => void
  disabled?: boolean
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function SelectedFiles({ files, onRemove, disabled = false }: SelectedFilesProps) {
  if (files.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No files selected yet.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {files.map((file, index) => (
        <li
          key={`${file.name}:${file.size}:${file.lastModified}`}
          className="flex items-center gap-3 rounded-lg border px-3 py-2"
        >
          <FileTextIcon className="size-4 shrink-0 text-muted-foreground" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{file.name}</span>
            <span className="text-xs text-muted-foreground">{formatSize(file.size)}</span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remove ${file.name}`}
            disabled={disabled}
            onClick={() => onRemove(index)}
          >
            <XIcon />
          </Button>
        </li>
      ))}
    </ul>
  )
}

export { SelectedFiles }
