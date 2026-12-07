import { z } from 'zod'

const env = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  NVIDIA_API_KEY: z.string().min(1),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_REFRESH_TOKEN: z.string().min(1),
  GOOGLE_DRIVE_FOLDER_ID: z.string().min(1),
})

export const configSchema = { env }
