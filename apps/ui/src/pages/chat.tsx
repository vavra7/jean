import { useEffect, useState } from "react"
import { ChevronsUpDownIcon, SendIcon } from "lucide-react"
import { aiApi, type AiProviderDto } from "@/lib/api"
import { useChat } from "@/hooks/use-chat"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Button } from "@/components/ui/button"

function ChatPage() {
  const [providers, setProviders] = useState<AiProviderDto[]>([])
  const [providerId, setProviderId] = useState<string | null>(null)
  const [providersError, setProvidersError] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const { messages, streaming, error, send } = useChat()

  useEffect(() => {
    let cancelled = false
    aiApi
      .listAiProviders()
      .then((all) => {
        if (cancelled) return
        const chatProviders = all.filter((provider) => provider.kind === "CHAT")
        setProviders(chatProviders)
        setProviderId((current) => current ?? chatProviders[0]?.id ?? null)
      })
      .catch((reason) => {
        if (cancelled) return
        setProvidersError(
          reason instanceof Error ? reason.message : "Failed to load AI providers"
        )
      })
    return () => {
      cancelled = true
    }
  }, [])

  const selectedProvider = providers.find((provider) => provider.id === providerId) ?? null

  function submit() {
    if (!providerId || streaming) return
    send(prompt, providerId, selectedProvider?.name ?? "")
    setPrompt("")
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg font-semibold">Chat</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {selectedProvider?.name ?? "Select a model"}
              <ChevronsUpDownIcon data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuRadioGroup
              value={providerId ?? ""}
              onValueChange={setProviderId}
            >
              {providers.map((provider) => (
                <DropdownMenuRadioItem key={provider.id} value={provider.id}>
                  {provider.name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {providersError && (
        <Alert variant="destructive">
          <AlertTitle>Providers unavailable</AlertTitle>
          <AlertDescription>{providersError}</AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <MessageScrollerProvider autoScroll>
        <MessageScroller className="flex-1 rounded-lg border">
          <MessageScrollerViewport>
            <MessageScrollerContent className="px-4 py-6">
              {messages.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No messages yet. Pick a model and say something.
                </p>
              )}
              {messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  <Message align={message.role === "user" ? "end" : "start"}>
                    <MessageContent>
                      {message.role === "assistant" && (
                        <MessageHeader>{message.providerName || "Assistant"}</MessageHeader>
                      )}
                      <Bubble
                        variant={message.role === "user" ? "default" : "muted"}
                        align={message.role === "user" ? "end" : "start"}
                      >
                        {message.role === "assistant" && message.content === "" ? (
                          <BubbleContent>
                            <span className="shimmer text-muted-foreground">Thinking…</span>
                          </BubbleContent>
                        ) : (
                          <BubbleContent className="whitespace-pre-wrap">
                            {message.content}
                          </BubbleContent>
                        )}
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>

      <InputGroup>
        <InputGroupInput
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              submit()
            }
          }}
          placeholder={selectedProvider ? `Message ${selectedProvider.name}…` : "Message…"}
          disabled={!selectedProvider || streaming}
          aria-label="Message"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={submit}
            disabled={!providerId || streaming || prompt.trim() === ""}
            aria-label="Send"
          >
            <SendIcon data-icon="inline-start" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export { ChatPage }
