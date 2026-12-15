import { z } from "zod"

const googleDriveAuthCallbackBodySchema = z.object({
  code: z.string().min(1).trim()
})

export const googleDriveSchemas = {
  authCallbackBody: googleDriveAuthCallbackBodySchema
}
