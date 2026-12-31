import { config } from "@/shared/lib/config"
import type { AuthUrl, DriveStatus } from "./types"

export async function handleCallback(code: string): Promise<void> {
  const response = await fetch(`${config.apiUrl}/google-drive/auth-callback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code })
  })
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Failed to complete authentication")
  }
}

export async function fetchDriveStatus(): Promise<DriveStatus> {
  const response = await fetch(`${config.apiUrl}/google-drive/status`)
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Failed to fetch Drive status")
  }
  return response.json()
}

export async function fetchAuthUrl(): Promise<AuthUrl> {
  const response = await fetch(`${config.apiUrl}/google-drive/auth-url`)
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Failed to fetch auth URL")
  }
  return response.json()
}
