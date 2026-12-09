import { createReadStream, existsSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { google } from "googleapis";
import { config } from "../config/index.js";

const filePath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../temp/asdf.pdf",
);

async function uploadAsdfPdfToRoot(): Promise<string> {
  if (!existsSync(filePath)) throw new Error(`File not found: ${filePath}`);
  const auth = new google.auth.OAuth2({
    clientId: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    redirectUri: "http://localhost",
  });
  auth.setCredentials({
    refresh_token: config.GOOGLE_REFRESH_TOKEN,
  });
  const drive = google.drive({ version: "v3", auth });
  const { data } = await drive.files.create({
    requestBody: { name: basename(filePath) },
    media: {
      mimeType: "application/pdf",
      body: createReadStream(filePath),
    },
    fields: "id",
  });
  if (!data.id) throw new Error("Google Drive upload returned no file id");
  return data.id;
}

export const fileUploadService = { uploadAsdfPdfToRoot };
