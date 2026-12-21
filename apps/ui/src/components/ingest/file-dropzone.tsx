import { useRef, useState } from "react"
import { CloudUploadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type FileDropzoneProps = {
  onFile: (file: File) => void
  disabled?: boolean
}

function FileDropzone({ onFile, disabled = false }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function openPicker() {
    inputRef.current?.click()
  }

  function handleFile(fileList: FileList | null) {
    const file = fileList?.[0]
    if (!file) return
    onFile(file)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return
    event.preventDefault()
    openPicker()
  }

  function handleDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    if (!disabled) setDragging(true)
  }

  function handleDragLeave() {
    setDragging(false)
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    if (disabled) return
    handleFile(event.dataTransfer.files)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-disabled={disabled}
      aria-label="Select file"
      onClick={openPicker}
      onKeyDown={handleKeyDown}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-10 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        dragging ? "border-primary bg-accent" : "border-input hover:bg-accent/50",
        disabled && "pointer-events-none opacity-50"
      )}
    >
      <CloudUploadIcon className="size-8 text-muted-foreground" />
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">Drop file here</p>
        <p className="text-sm text-muted-foreground">or click to browse</p>
      </div>
      <Button type="button" variant="outline" size="sm" disabled={disabled}>
        Select file
      </Button>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files)
          event.target.value = ""
        }}
      />
    </div>
  )
}

export { FileDropzone }
