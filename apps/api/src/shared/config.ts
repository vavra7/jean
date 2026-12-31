import "dotenv/config"
import { z } from "zod"

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535),
  HOST: z.string().min(1),
  UI_ORIGIN: z.url(),
  MONGO_URL: z.string().min(1),
  SECRET_ENCRYPTION_KEY: z.string().min(1),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_REDIRECT_URI: z.url()
})

const result = envSchema.safeParse(process.env)

if (!result.success) {
  throw new Error(z.prettifyError(result.error))
}

export const config = {
  port: result.data.PORT,
  host: result.data.HOST,
  uiOrigin: result.data.UI_ORIGIN,
  mongoUrl: result.data.MONGO_URL,
  secretEncryptionKey: result.data.SECRET_ENCRYPTION_KEY,
  googleClientId: result.data.GOOGLE_CLIENT_ID,
  googleClientSecret: result.data.GOOGLE_CLIENT_SECRET,
  googleRedirectUri: result.data.GOOGLE_REDIRECT_URI
}
