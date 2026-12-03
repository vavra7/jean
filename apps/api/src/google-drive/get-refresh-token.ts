import { google } from 'googleapis'
import '../env.js'

const requiredEnv = (name: string): string => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing env var: ${name}`)
  return value
}

const redirectUri = 'http://localhost'
const scope = ['https://www.googleapis.com/auth/drive']

const createAuthClient = () =>
  new google.auth.OAuth2({
    clientId: requiredEnv('GOOGLE_CLIENT_ID'),
    clientSecret: requiredEnv('GOOGLE_CLIENT_SECRET'),
    redirectUri,
  })

export const getGoogleDriveAuthUrl = (): string =>
  createAuthClient().generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope,
  })

export const getGoogleDriveRefreshToken = async (
  code: string,
): Promise<string> => {
  const { tokens } = await createAuthClient().getToken(code.trim())
  if (!tokens.refresh_token) {
    throw new Error(
      'No refresh token returned. Revoke app access at https://myaccount.google.com/permissions and retry.',
    )
  }

  return tokens.refresh_token
}
