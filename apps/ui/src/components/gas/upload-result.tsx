import { CircleAlertIcon, CircleCheckIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

type UploadResultProps = {
  uploadedNames: string[]
  error: string | null
}

function UploadResult({ uploadedNames, error }: UploadResultProps) {
  if (error) {
    return (
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Upload failed</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (uploadedNames.length === 0) return null

  return (
    <Alert>
      <CircleCheckIcon />
      <AlertTitle>
        {uploadedNames.length === 1
          ? "1 receipt uploaded"
          : `${uploadedNames.length} receipts uploaded`}
      </AlertTitle>
      <AlertDescription>
        <ul className="flex flex-col gap-1">
          {uploadedNames.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  )
}

export { UploadResult }
