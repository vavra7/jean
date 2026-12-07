import 'dotenv/config'
import { configSchema } from './config.schema.js'

function parseEnv() {
  const parsed = configSchema.env.safeParse(process.env)
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('\n')
    throw new Error(`Invalid environment configuration:\n${issues}`)
  }
  return parsed.data
}

export const env = { ...parseEnv() }
