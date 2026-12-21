import { Loader2Icon } from "lucide-react"
import { FileDropzone } from "@/components/ingest/file-dropzone"
import { SelectedFile } from "@/components/ingest/selected-file"
import { UploadResult } from "@/components/ingest/upload-result"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useIngest } from "@/hooks/use-ingest"

function App() {
  const {
    file,
    status,
    progress,
    uploadedName,
    error,
    selectFile,
    removeFile,
    clear,
    ingest,
  } = useIngest()
  const uploading = status === "uploading"
  const empty = !file && !uploadedName && !error

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Ingest file</h1>
        <p className="text-sm text-muted-foreground">Upload a file to the ingestion service.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>File</CardTitle>
          <CardDescription>Select a file to upload.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FileDropzone onFile={selectFile} disabled={uploading} />
          <SelectedFile file={file} onRemove={removeFile} disabled={uploading} />
          {uploading && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Uploading</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
          <UploadResult uploadedName={uploadedName} error={error} />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" onClick={clear} disabled={uploading || empty}>
            Clear
          </Button>
          <Button onClick={ingest} disabled={!file || uploading}>
            {uploading && <Loader2Icon className="animate-spin" />}
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
