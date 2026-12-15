import type { z } from "zod"
import { googleDriveSchemas } from "./google-drive.schemas.js"

// Data transfer objects

export type GoogleDriveAuthCallbackDto = z.infer<
  typeof googleDriveSchemas.authCallbackBody
>

export interface GoogleDriveAuthUrlDto {
  authUrl: string
}

export interface GoogleDriveStatusDto {
  connected: boolean
}
