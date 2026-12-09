import { google } from "googleapis";
import { config } from "../config/index.js";

const redirectUri = "http://localhost";
const scope = ["https://www.googleapis.com/auth/drive"];

function createAuthClient(): InstanceType<typeof google.auth.OAuth2> {
  return new google.auth.OAuth2({
    clientId: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    redirectUri,
  });
}

function getGoogleDriveAuthUrl(): string {
  return createAuthClient().generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope,
  });
}

async function getGoogleDriveRefreshToken(code: string): Promise<string> {
  const { tokens } = await createAuthClient().getToken(code.trim());
  if (!tokens.refresh_token) {
    throw new Error(
      "No refresh token returned. Revoke app access at https://myaccount.google.com/permissions and retry.",
    );
  }
  return tokens.refresh_token;
}

export const googleDriveAuthService = {
  getGoogleDriveAuthUrl,
  getGoogleDriveRefreshToken,
};
