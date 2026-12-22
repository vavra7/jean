import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useFiles } from "@/hooks/use-files"
import { ingestionApi } from "@/lib/api"

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const units = ["KB", "MB", "GB", "TB"]
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString()
}

function FilesPage() {
  const { files, status, error } = useFiles()

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Size</TableHead>
          <TableHead>Created</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {status === "loading" && (
          <TableRow>
            <TableCell colSpan={5} className="text-center text-muted-foreground">
              Loading...
            </TableCell>
          </TableRow>
        )}
        {status === "error" && (
          <TableRow>
            <TableCell colSpan={5}>
              <Alert variant="destructive">
                <AlertTitle>Failed to load files</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </TableCell>
          </TableRow>
        )}
        {status === "success" && files.length === 0 && (
          <TableRow>
            <TableCell colSpan={5} className="text-center text-muted-foreground">
              No files yet. Ingest one first.
            </TableCell>
          </TableRow>
        )}
        {status === "success" &&
          files.map((file) => (
            <TableRow key={file.id}>
              <TableCell className="font-medium">{file.name}</TableCell>
              <TableCell className="text-muted-foreground">{file.mimeType}</TableCell>
              <TableCell className="text-muted-foreground">{formatSize(file.size)}</TableCell>
              <TableCell className="text-muted-foreground">{formatDate(file.createdAt)}</TableCell>
              <TableCell>
                <Button variant="link" size="sm" asChild>
                  <a href={ingestionApi.downloadFileUrl(file.id)}>Download</a>
                </Button>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  )
}

export { FilesPage }