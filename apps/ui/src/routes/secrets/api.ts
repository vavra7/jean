import { config } from "@/shared/lib/config"
import type { SecretDto } from "./types"

export async function fetchSecrets(): Promise<SecretDto[]> {
  const response = await fetch(`${config.apiUrl}/secrets`)
  if (!response.ok) {
    throw new Error("Failed to fetch secrets")
  }
  return response.json()
}
