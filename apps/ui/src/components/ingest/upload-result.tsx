import { CircleAlertIcon, CircleCheckIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

type UploadResultProps = {
  uploadedName: string | null
  error: string | null
}

function UploadResult({ uploadedName, error }: UploadResultProps) {
  if (error) {
    return (
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Upload failed</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (!uploadedName) return null

  return (
    <Alert>
      <CircleCheckIcon />
      <AlertTitle>File uploaded</AlertTitle>
      <AlertDescription>{uploadedName}</AlertDescription>
    </Alert>
  )
}

export { UploadResult }
