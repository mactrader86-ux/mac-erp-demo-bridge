import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatStatus } from "ai";
import { X } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { CHAT_MAX_MESSAGE_LENGTH, CHAT_MAX_TURNS } from "@/lib/chat.schema";
import { SITE, whatsappUrl } from "@/lib/site";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

const SUGGESTIONS = [
  "What does your School ERP include?",
  "How does RFID attendance work?",
  "I want to book a free demo",
];

const textOf = (m: ChatMessage) => m.parts.map((p) => p.text).join("");

export function ChatPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (!busy) inputRef.current?.focus();
  }, [busy]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, CHAT_MAX_MESSAGE_LENGTH);
      if (!text || busy) return;
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        parts: [{ type: "text", text }],
      };
      const history = [...messages, userMessage];
      setMessages(history);
      setStatus("submitted");
      setError(null);

      const controller = new AbortController();
      abortRef.current = controller;
      const assistantId = crypto.randomUUID();
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history
              .slice(-CHAT_MAX_TURNS)
              .map((m) => ({ role: m.role, content: textOf(m) }))
              .filter((m) => m.content),
          }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          throw new Error(res.status === 429 ? "busy" : "failed");
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let answer = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          if (!answer) continue;
          setStatus("streaming");
          const current = answer;
          setMessages([
            ...history,
            { id: assistantId, role: "assistant", parts: [{ type: "text", text: current }] },
          ]);
        }
        if (!answer) throw new Error("failed");
        setStatus("ready");
      } catch (err) {
        if (controller.signal.aborted) {
          setStatus("ready");
          return;
        }
        setStatus("error");
        setError(
          err instanceof Error && err.message === "busy"
            ? "The assistant is busy right now. Please try again in a minute."
            : "Sorry, the assistant could not answer. Please try again or message us on WhatsApp.",
        );
      } finally {
        abortRef.current = null;
      }
    },
    [busy, messages],
  );

  const handleSubmit = (message: PromptInputMessage) => {
    void send(message.text ?? "");
  };

  return (
    <section
      aria-label="Chat with Mac ERP Assistant"
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96"
    >
      <header className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
        <img
          src="/favicon.png"
          alt=""
          width={36}
          height={36}
          className="size-9 shrink-0 rounded-full bg-white object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Mac ERP Assistant</p>
          <p className="truncate text-xs opacity-80">Ask about our software and services</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid size-8 shrink-0 place-items-center rounded-full transition-colors hover:bg-primary-foreground/15"
        >
          <X className="size-4" />
        </button>
      </header>

      <Conversation>
        <ConversationContent className="gap-5">
          <Message from="assistant">
            <MessageContent>
              <MessageResponse>
                {`Hello! I'm the ${SITE.name} assistant. Ask me about our ERP, AI automation, RFID, GPS tracking, websites or digital marketing.`}
              </MessageResponse>
            </MessageContent>
          </Message>

          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="rounded-full border border-border px-3 py-1.5 text-left text-xs text-foreground transition-colors hover:border-accent hover:bg-accent/10"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => (
            <Message key={m.id} from={m.role}>
              <MessageContent className="group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                {m.parts.map((part, i) =>
                  m.role === "assistant" ? (
                    <MessageResponse key={i}>{part.text}</MessageResponse>
                  ) : (
                    <p key={i} className="whitespace-pre-wrap">
                      {part.text}
                    </p>
                  ),
                )}
              </MessageContent>
            </Message>
          ))}

          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Typing…</Shimmer>
              </MessageContent>
            </Message>
          )}

          {error && (
            <div role="alert" className="rounded-lg border border-destructive/30 p-3 text-sm">
              <p className="text-destructive">{error}</p>
              <a
                href={whatsappUrl("Hello Mac ERP Technologies, I have a question.")}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block font-medium text-primary underline"
              >
                Chat on WhatsApp
              </a>
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t border-border p-3">
        <PromptInput onSubmit={handleSubmit}>
          <PromptInputTextarea
            ref={inputRef}
            autoFocus
            aria-label="Your message"
            placeholder="Type your question…"
            maxLength={CHAT_MAX_MESSAGE_LENGTH}
            className="min-h-12"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit
              status={status === "error" ? "ready" : status}
              onStop={() => abortRef.current?.abort()}
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </section>
  );
}
