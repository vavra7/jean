export type AiProviderDto = {
  id: string
  providerName: string
  modelName: string
  baseUrl: string
  modelId: string
  createdAt: string
  updatedAt: string
}

export type ChatRole = "system" | "user" | "assistant"

export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
}

export type ModeFrame = {
  type: "mode"
  providerId: string
}

export type MessageFrame = {
  type: "message"
  messages: Array<{ role: ChatRole; content: string }>
}

export type InboundFrame = ModeFrame | MessageFrame

export type TokenFrame = {
  type: "token"
  text: string
}

export type DoneFrame = {
  type: "done"
}

export type ErrorFrame = {
  type: "error"
  message: string
}

export type OutboundFrame = TokenFrame | DoneFrame | ModeFrame | ErrorFrame

export type ChatStatus = "connecting" | "ready" | "streaming" | "error"
