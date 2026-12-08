import { Loader2Icon } from "lucide-react"
import { FileDropzone } from "@/components/gas/file-dropzone"
import { SelectedFiles } from "@/components/gas/selected-files"
import { UploadResult } from "@/components/gas/upload-result"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useGasUpload } from "@/hooks/use-gas-upload"

function App() {
  const { files, status, uploadedNames, error, addFiles, removeFile, clear, upload } =
    useGasUpload()
  const uploading = status === "uploading"
  const empty = files.length === 0 && uploadedNames.length === 0 && !error

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Gas receipts</h1>
        <p className="text-sm text-muted-foreground">
          Upload PDF receipts to the accounting service.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Receipts</CardTitle>
          <CardDescription>Select one or more PDF files to upload.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FileDropzone onFiles={addFiles} disabled={uploading} />
          <SelectedFiles files={files} onRemove={removeFile} disabled={uploading} />
          <UploadResult uploadedNames={uploadedNames} error={error} />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" onClick={clear} disabled={uploading || empty}>
            Clear
          </Button>
          <Button onClick={upload} disabled={files.length === 0 || uploading}>
            {uploading && <Loader2Icon className="animate-spin" />}
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
