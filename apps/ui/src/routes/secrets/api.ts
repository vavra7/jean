import { config } from "@/shared/lib/config"
import type { Secret, SecretFormInput } from "./types"

export async function createSecret(input: SecretFormInput): Promise<Secret> {
  const response = await fetch(`${config.apiUrl}/secrets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  })
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Request failed")
  }
  return response.json()
}

export async function fetchSecrets(): Promise<Secret[]> {
  const response = await fetch(`${config.apiUrl}/secrets`)
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Failed to fetch secrets")
  }
  return response.json()
}

export async function updateSecret(
  id: string,
  input: SecretFormInput
): Promise<Secret> {
  const response = await fetch(`${config.apiUrl}/secrets/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  })
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Request failed")
  }
  return response.json()
}

export async function deleteSecret(id: string): Promise<void> {
  const response = await fetch(`${config.apiUrl}/secrets/${id}`, {
    method: "DELETE"
  })
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Request failed")
  }
}
