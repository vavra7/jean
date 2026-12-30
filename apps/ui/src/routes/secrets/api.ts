import { API_URL } from "@/shared/lib/config"
import type { SecretDto } from "./types"

export async function fetchSecrets(): Promise<SecretDto[]> {
  const response = await fetch(`${API_URL}/secrets`)
  if (!response.ok) {
    throw new Error("Failed to fetch secrets")
  }
  return response.json()
}
