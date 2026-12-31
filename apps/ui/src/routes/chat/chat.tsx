import { useRef, useState } from "react"
import type { KeyboardEvent, SubmitEvent } from "react"
import { ArrowUpIcon, ChevronDownIcon, MessageSquareIcon } from "lucide-react"

import { Alert, AlertDescription } from "@/shared/components/alert"
import { Bubble, BubbleContent } from "@/shared/components/bubble"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from "@/shared/components/dropdown-menu"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "@/shared/components/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea
} from "@/shared/components/input-group"
import { Message, MessageContent } from "@/shared/components/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport
} from "@/shared/components/message-scroller"

import { useChatSocket } from "./hooks"

export function ChatPage() {
  const {
    messages,
    status,
    selectedProviderId,
    errorMessage,
    providers,
    selectProvider,
    send
  } = useChatSocket()

  const [text, setText] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  const selectedProvider = providers.find(
    provider => provider.id === selectedProviderId
  )
  const isStreaming = status === "streaming"
  const canSend = status === "ready" && selectedProviderId !== null

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    if (!canSend) return
    send(text)
    setText("")
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
      {errorMessage && (
        <Alert variant="destructive">
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}
      {messages.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MessageSquareIcon />
            </EmptyMedia>
            <EmptyTitle>No messages yet</EmptyTitle>
            <EmptyDescription>
              Pick a provider and send a message to start the conversation.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <MessageScrollerProvider autoScroll>
          <MessageScroller className="flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent className="py-4">
                {messages.map(message => {
                  const isUser = message.role === "user"
                  const isThinking =
                    !isUser && isStreaming && message.content === ""
                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={isUser}
                    >
                      <Message align={isUser ? "end" : "start"}>
                        <MessageContent>
                          <Bubble
                            variant={isUser ? "default" : "secondary"}
                            align={isUser ? "end" : "start"}
                          >
                            <BubbleContent className="whitespace-pre-wrap">
                              {isThinking ? (
                                <span className="shimmer">Thinking…</span>
                              ) : (
                                message.content
                              )}
                            </BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  )
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}
      <form ref={formRef} onSubmit={handleSubmit}>
        <InputGroup>
          <InputGroupTextarea
            value={text}
            onChange={event => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Send a message..."
            className="p-3"
            disabled={!canSend}
            aria-label="Message"
          />
          <InputGroupAddon align="block-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <InputGroupButton
                  size="sm"
                  variant="outline"
                  className="ml-auto rounded-full"
                  disabled={status !== "ready"}
                >
                  {selectedProvider?.providerName ?? "Select provider"}
                  <ChevronDownIcon data-icon="inline-end" />
                </InputGroupButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuRadioGroup
                  value={selectedProviderId ?? ""}
                  onValueChange={selectProvider}
                >
                  <DropdownMenuGroup>
                    {providers.map(provider => (
                      <DropdownMenuRadioItem
                        key={provider.id}
                        value={provider.id}
                      >
                        {`${provider.providerName} · ${provider.modelName}`}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              className="rounded-full"
              disabled={!canSend}
              aria-label="Send"
            >
              <ArrowUpIcon data-icon="inline-end" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
