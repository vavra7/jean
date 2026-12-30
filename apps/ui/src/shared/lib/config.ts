import { z } from "zod"

const envSchema = z.object({
  VITE_API_URL: z.url()
})

const result = envSchema.safeParse(import.meta.env)

if (!result.success) {
  throw new Error(z.prettifyError(result.error))
}

export const config = { apiUrl: result.data.VITE_API_URL }
