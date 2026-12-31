import { config } from "@/shared/lib/config"
import type { AiProvider, AiProviderFormInput, Secret } from "./types"

export async function createAiProvider(
  input: AiProviderFormInput
): Promise<AiProvider> {
  const response = await fetch(`${config.apiUrl}/ai-providers`, {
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

export async function fetchAiProviders(): Promise<AiProvider[]> {
  const response = await fetch(`${config.apiUrl}/ai-providers`)
  if (!response.ok) {
    let payload: { error?: string } | null
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
    throw new Error(payload?.error ?? "Failed to fetch AI providers")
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

export async function updateAiProvider(
  id: string,
  input: AiProviderFormInput
): Promise<AiProvider> {
  const response = await fetch(`${config.apiUrl}/ai-providers/${id}`, {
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

export async function deleteAiProvider(id: string): Promise<void> {
  const response = await fetch(`${config.apiUrl}/ai-providers/${id}`, {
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
