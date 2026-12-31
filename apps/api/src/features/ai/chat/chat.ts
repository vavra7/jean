import { ChatOpenAI } from "@langchain/openai"
import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"
import { SecretModel } from "../../../shared/models/secret-model.js"
import { decrypt } from "../../../shared/utils/secret-encryption.js"
import type { ChatMessages } from "./types.js"

export function createChatSession(): {
  setMode(providerId: string): Promise<void>
  isStreaming: boolean
  stream(messages: ChatMessages, signal: AbortSignal): AsyncIterable<string>
  abort(): void
} {
  let currentProviderId: string | null = null
  let streaming = false
  let controller: AbortController | null = null

  async function* generate(
    messages: ChatMessages,
    signal: AbortSignal
  ): AsyncGenerator<string, void, unknown> {
    try {
      if (!currentProviderId) {
        throw new Error("no ai mode selected")
      }
      const provider = await AiProviderModel.findById(currentProviderId)
      if (!provider) {
        throw new Error(`ai provider not found: ${currentProviderId}`)
      }
      if (!provider.secretId) {
        throw new Error(`ai provider ${currentProviderId} has no secret`)
      }
      const secret = await SecretModel.findById(provider.secretId)
      if (!secret) {
        throw new Error(`secret ${provider.secretId.toString()} not found`)
      }
      const apiKey = decrypt(secret.value)
      if (!apiKey) {
        throw new Error(`ai provider ${currentProviderId} has an empty api key`)
      }
      const model = new ChatOpenAI({
        apiKey,
        model: provider.modelId,
        configuration: { baseURL: provider.baseUrl }
      })
      const stream = await model.stream(messages, { signal })
      for await (const chunk of stream) {
        const { content } = chunk
        if (typeof content === "string") {
          if (content) yield content
          continue
        }
        for (const part of content) {
          if (part.type === "text" && typeof part.text === "string") {
            if (part.text) yield part.text
          }
        }
      }
    } finally {
      streaming = false
      controller = null
    }
  }

  return {
    get isStreaming(): boolean {
      return streaming
    },

    async setMode(providerId: string): Promise<void> {
      const provider = await AiProviderModel.findById(providerId)
      if (!provider) {
        throw new Error(`ai provider not found: ${providerId}`)
      }
      currentProviderId = providerId
    },

    stream(messages: ChatMessages, signal: AbortSignal): AsyncIterable<string> {
      streaming = true
      controller = new AbortController()
      return generate(messages, AbortSignal.any([signal, controller.signal]))
    },

    abort(): void {
      controller?.abort()
      streaming = false
    }
  }
}
