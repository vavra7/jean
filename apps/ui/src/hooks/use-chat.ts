import { useCallback, useEffect, useRef, useState } from "react"
import { aiChatSocketUrl } from "@/lib/api"

export type ChatRole = "system" | "user" | "assistant"

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  providerName: string | null
}

type ChatFrame =
  | { type: "token"; text: string; sessionId: string }
  | { type: "done" }
  | { type: "error"; message: string }

let nextMessageId = 0

function newMessageId(): string {
  nextMessageId += 1
  return `message-${nextMessageId}`
}

function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [streaming, setStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const socketRef = useRef<WebSocket | null>(null)
  const messagesRef = useRef<ChatMessage[]>([])
  const streamingRef = useRef(false)
  const sessionIdRef = useRef<string | null>(null)
  const pendingIdRef = useRef<string | null>(null)
  const closedByUnmountRef = useRef(false)

  useEffect(() => {
    const socket = new WebSocket(aiChatSocketUrl)
    socketRef.current = socket

    socket.onmessage = (event) => {
      let frame: ChatFrame
      try {
        frame = JSON.parse(String(event.data)) as ChatFrame
      } catch {
        return
      }

      if (frame.type === "token") {
        sessionIdRef.current = frame.sessionId
        const pendingId = pendingIdRef.current
        if (!pendingId) return
        setMessages((prev) =>
          prev.map((message) =>
            message.id === pendingId
              ? { ...message, content: message.content + frame.text }
              : message
          )
        )
        return
      }

      if (frame.type === "done") {
        streamingRef.current = false
        pendingIdRef.current = null
        setStreaming(false)
        return
      }

      if (frame.type === "error") {
        streamingRef.current = false
        pendingIdRef.current = null
        setStreaming(false)
        setError(frame.message || "Chat request failed")
      }
    }

    socket.onclose = () => {
      if (closedByUnmountRef.current) return
      if (streamingRef.current) {
        streamingRef.current = false
        pendingIdRef.current = null
        setStreaming(false)
        setError("Connection closed before the response completed")
      }
    }

    return () => {
      closedByUnmountRef.current = true
      socket.close()
    }
  }, [])

  const send = useCallback((text: string, providerId: string, providerName: string) => {
    const trimmed = text.trim()
    if (!trimmed || streamingRef.current) return

    const socket = socketRef.current
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      setError("Chat connection is not available")
      return
    }

    const userMessage: ChatMessage = {
      id: newMessageId(),
      role: "user",
      content: trimmed,
      providerName: null,
    }
    const assistantMessage: ChatMessage = {
      id: newMessageId(),
      role: "assistant",
      content: "",
      providerName,
    }

    setMessages((prev) => [...prev, userMessage, assistantMessage])
    messagesRef.current = [...messagesRef.current, userMessage, assistantMessage]
    streamingRef.current = true
    pendingIdRef.current = assistantMessage.id
    setStreaming(true)
    setError(null)

    socket.send(
      JSON.stringify({
        sessionId: sessionIdRef.current,
        message: trimmed,
        providerId
      })
    )
  }, [])

  return { messages, streaming, error, send }
}

export { useChat }