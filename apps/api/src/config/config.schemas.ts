import { z } from "zod"

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535),
  UI_ORIGIN: z.string().min(1),
  NVIDIA_API_KEY: z.string().min(1),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_REFRESH_TOKEN: z.string().min(1),
  GOOGLE_DRIVE_FOLDER_ID: z.string().min(1),
  MONGO_URL: z.string().min(1),
  TOKEN_ENCRYPTION_KEY: z.string().min(1)
})

export const configSchemas = { env: envSchema }
