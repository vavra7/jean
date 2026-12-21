import { FileTextIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type SelectedFileProps = {
  file: File | null
  onRemove: () => void
  disabled?: boolean
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function SelectedFile({ file, onRemove, disabled = false }: SelectedFileProps) {
  if (!file) {
    return <p className="text-sm text-muted-foreground">No file selected yet.</p>
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border px-3 py-2">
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
        onClick={onRemove}
      >
        <XIcon />
      </Button>
    </div>
  )
}

export { SelectedFile }
