import { useCallback, useEffect, useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { fetchAiProviders, openChatSocket } from "./api"
import type {
  ChatMessage,
  ChatStatus,
  InboundFrame,
  OutboundFrame
} from "./types"

export function useChatSocket() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState<ChatStatus>("connecting")
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(
    null
  )
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { data: providersData } = useQuery({
    queryKey: ["ai-providers"],
    queryFn: fetchAiProviders
  })
  const providers = providersData ?? []

  const socketRef = useRef<WebSocket | null>(null)
  const isAliveRef = useRef(false)
  const autoSelectedSocketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const socket = openChatSocket()
    socketRef.current = socket
    isAliveRef.current = true

    const isCurrent = () => isAliveRef.current && socketRef.current === socket

    const dropEmptyAssistantMessage = () => {
      setMessages(prev => {
        const last = prev[prev.length - 1]
        if (last && last.role === "assistant" && last.content === "") {
          return prev.slice(0, -1)
        }
        return prev
      })
    }

    socket.onopen = () => {
      if (!isCurrent()) return
      setStatus("ready")
    }

    socket.onmessage = event => {
      if (!isCurrent()) return
      const frame = JSON.parse(event.data as string) as OutboundFrame
      switch (frame.type) {
        case "token":
          setMessages(prev => {
            const next = [...prev]
            const last = next[next.length - 1]
            if (last && last.role === "assistant") {
              next[next.length - 1] = {
                ...last,
                content: last.content + frame.text
              }
            }
            return next
          })
          break
        case "done":
          dropEmptyAssistantMessage()
          setStatus("ready")
          break
        case "error":
          dropEmptyAssistantMessage()
          setErrorMessage(frame.message)
          setStatus("ready")
          break
        case "mode":
          setSelectedProviderId(frame.providerId)
          break
      }
    }

    socket.onerror = () => {
      if (!isCurrent()) return
      dropEmptyAssistantMessage()
      setStatus("error")
      setErrorMessage("Chat connection failed")
    }

    socket.onclose = () => {
      if (!isCurrent()) return
      dropEmptyAssistantMessage()
      setStatus("error")
      setErrorMessage("Chat connection closed")
    }

    return () => {
      isAliveRef.current = false
      socketRef.current = null
      socket.onopen = null
      socket.onmessage = null
      socket.onerror = null
      socket.onclose = null
      socket.close()
    }
  }, [])

  const sendFrame = useCallback((frame: InboundFrame) => {
    const socket = socketRef.current
    if (!socket || socket.readyState !== WebSocket.OPEN) return
    socket.send(JSON.stringify(frame))
  }, [])

  // Auto-select the first provider once the socket is open and providers are loaded.
  useEffect(() => {
    const socket = socketRef.current
    if (!socket || socket.readyState !== WebSocket.OPEN) return
    if (autoSelectedSocketRef.current === socket) return
    const firstProvider = providers[0]
    if (!firstProvider) return
    autoSelectedSocketRef.current = socket
    sendFrame({ type: "mode", providerId: firstProvider.id })
  }, [status, providers, sendFrame])

  const selectProvider = useCallback(
    (providerId: string) => {
      if (providerId === selectedProviderId) return
      setSelectedProviderId(providerId)
      sendFrame({ type: "mode", providerId })
    },
    [sendFrame, selectedProviderId]
  )

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim()
      if (!trimmed) return
      const socket = socketRef.current
      if (!socket || socket.readyState !== WebSocket.OPEN) return

      const nextMessages: ChatMessage[] = [
        ...messages,
        { id: crypto.randomUUID(), role: "user", content: trimmed },
        { id: crypto.randomUUID(), role: "assistant", content: "" }
      ]
      setMessages(nextMessages)
      setErrorMessage(null)
      setStatus("streaming")

      const frameMessages = nextMessages
        .filter(message => message.content.length > 0)
        .map(message => ({ role: message.role, content: message.content }))
      socket.send(JSON.stringify({ type: "message", messages: frameMessages }))
    },
    [messages]
  )

  return {
    messages,
    status,
    selectedProviderId,
    errorMessage,
    providers,
    selectProvider,
    send
  }
}
