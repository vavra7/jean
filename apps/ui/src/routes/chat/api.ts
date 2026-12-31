import { config } from "@/shared/lib/config"
import type { AiProvider } from "./types"

export async function fetchAiProviders(): Promise<AiProvider[]> {
  const response = await fetch(`${config.apiUrl}/ai-providers`)
  if (!response.ok) {
    throw new Error("Failed to fetch AI providers")
  }
  return response.json()
}

export function openChatSocket(): WebSocket {
  const wsUrl = config.apiUrl.replace(/^http/, "ws")
  return new WebSocket(`${wsUrl}/ai/chat`)
}
