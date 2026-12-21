"use client";

import { AlertTriangle, Bot, Clock, Send, Lock, Trash2 } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { useChatContext } from "@/components/chat/ChatContext";
import { type ChatAntiSpamState, useAIChat } from "@/hooks/useAIChat";
import { useDiscord } from "@/hooks/useDiscord";
import {
  CHAT_HONEYPOT_FIELD,
  CHAT_STARTED_AT_FIELD,
  detectChatSpam,
} from "@/lib/chat-protection";

/**
 * Chat console & widget components with AI integration, Discord logging,
 * anti-spam heuristics, and live rate-limit countdown UX.
 */

type MessagePart = {
  type: string;
  text?: string;
  content?: string;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts?: MessagePart[];
  content?: string | MessagePart[];
};

type StoredMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: number;
};

const STORED_MESSAGES_KEY = "ir-chat-messages";
const MAX_STORED_MESSAGES = 10;
const MAX_MESSAGE_LENGTH = 1500;
const CLIENT_COOLDOWN_MS = 1_000;

function formatCountdown(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

function extractNoticeFromError(err: Error | undefined): {
  isTransientNotice: boolean;
  message: string;
} | null {
  if (!err) return null;
  const raw = err.message ?? "";

  let parsed = raw;
  try {
    const obj = JSON.parse(raw) as { error?: string };
    if (typeof obj.error === "string") parsed = obj.error;
  } catch {
    // Plain text message
  }

  const lower = parsed.toLowerCase();
  if (
    lower.includes("too many requests") ||
    lower.includes("rate limit") ||
    lower.includes("429") ||
    lower.includes("spam") ||
    lower.includes("2 links") ||
    lower.includes("same message")
  ) {
    return {
      isTransientNotice: true,
      message: parsed || "Slow down a bit. Please wait a moment and try again.",
    };
  }

  return { isTransientNotice: false, message: parsed };
}

export function ChatConsole({
  inline = false,
  isOpen = true,
}: {
  inline?: boolean;
  isOpen?: boolean;
}) {
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [hasLoadedPreviousMessages, setHasLoadedPreviousMessages] =
    useState(false);
  const [previousMessagesTimestamp, setPreviousMessagesTimestamp] = useState<
    number | null
  >(null);

  // Anti-spam metadata sent with API calls (honeypot + mount timestamp)
  const antiSpamRef = useRef<ChatAntiSpamState>({
    honeypot: "",
    startedAt: null,
  });

  useEffect(() => {
    antiSpamRef.current.startedAt = Date.now();
    return () => {
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
    };
  }, []);

  const getAntiSpamBody = useCallback(
    () => ({
      [CHAT_HONEYPOT_FIELD]: antiSpamRef.current.honeypot,
      [CHAT_STARTED_AT_FIELD]: antiSpamRef.current.startedAt,
    }),
    [],
  );

  // Use chat hook for AI functionality (extra fields safely defaulted for unit test mocks)
  const {
    messages,
    sendMessage,
    status,
    error,
    id: chatId,
    setMessages,
    clearError,
    rateLimitRemainingSec = 0,
    serverNotice = null,
    clearServerNotice,
  } = useAIChat(getAntiSpamBody);

  // Use Discord hook for logging
  const { logToDiscord, isDiscordOffline, resetDiscordThread } = useDiscord(
    chatId,
    antiSpamRef,
  );

  const isRateLimited = rateLimitRemainingSec > 0;
  const errorInfo = extractNoticeFromError(error);
  const hasTransientError =
    isRateLimited ||
    Boolean(serverNotice) ||
    Boolean(errorInfo?.isTransientNotice);
  const isOffline = (Boolean(error) && !hasTransientError) || isDiscordOffline;

  const activeNotice = isRateLimited
    ? null
    : (notice ??
      serverNotice ??
      (errorInfo?.isTransientNotice ? errorInfo.message : null));

  // Load previous messages from localStorage on mount and add them to useChat's messages array
  useEffect(() => {
    if (typeof window !== "undefined" && !hasLoadedPreviousMessages) {
      try {
        const stored = localStorage.getItem(STORED_MESSAGES_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as StoredMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            const previousUIMessages = parsed.map((msg) => ({
              id: `prev-${msg.id}`,
              role: msg.role,
              parts: [{ type: "text" as const, text: msg.text }],
            }));

            const lastTimestamp = parsed[parsed.length - 1]?.timestamp;
            if (lastTimestamp) {
              // eslint-disable-next-line react-hooks/set-state-in-effect
              setPreviousMessagesTimestamp(lastTimestamp);
            }

            setMessages(previousUIMessages as typeof messages);
            setHasLoadedPreviousMessages(true);

            // Jump straight to the latest message when restoring a session.
            requestAnimationFrame(() => {
              const container = messagesContainerRef.current;
              if (container) container.scrollTop = container.scrollHeight;
            });
          }
        }
      } catch (_err) {
        // Ignore malformed localStorage
      }
    }
  }, [hasLoadedPreviousMessages, setMessages]);

  // Scroll only the messages pane. (scrollIntoView would also scroll every
  // scrollable ancestor, i.e. yank the whole page down to the chat on load
  // and on every streamed token.)
  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const container = messagesContainerRef.current;
    if (!container) return;
    if (typeof container.scrollTo === "function") {
      container.scrollTo({ top: container.scrollHeight, behavior });
    } else {
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  useEffect(() => {
    if (messages.length === 0) return;
    const frame = requestAnimationFrame(() =>
      // Streaming updates fire many times a second: follow them instantly so
      // smooth-scroll animations don't pile up and stutter.
      scrollToBottom(status === "streaming" ? "instant" : "smooth"),
    );
    return () => cancelAnimationFrame(frame);
  }, [messages, status, scrollToBottom]);

  useEffect(() => {
    if (!isOpen || messages.length === 0) return;
    const frame = requestAnimationFrame(() => scrollToBottom("instant"));
    return () => cancelAnimationFrame(frame);
  }, [isOpen, messages.length, scrollToBottom]);

  const getMessageText = useCallback((message: ChatMessage): string => {
    if (Array.isArray(message.parts)) {
      return message.parts
        .filter((part) => part.type === "text")
        .map((part) => part.text || "")
        .join("");
    }
    if (typeof message.content === "string") {
      return message.content;
    }
    if (Array.isArray(message.content)) {
      return message.content
        .filter((part) => part.type === "text" || part.type === "input_text")
        .map((part) => part.text || part.content || "")
        .join("");
    }
    return "";
  }, []);

  // Log AI responses to Discord when streaming completes
  const prevStatusRef = useRef<string>(status);

  useEffect(() => {
    const wasStreaming = prevStatusRef.current === "streaming";
    const isNowReady = status === "ready";
    prevStatusRef.current = status;

    if (wasStreaming && isNowReady) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage && lastMessage.role === "assistant") {
        const messageText = getMessageText(lastMessage as ChatMessage);
        if (messageText) {
          logToDiscord(messageText, "assistant").catch((err) => {
            console.error("Failed to log AI response to Discord:", err);
          });

          if (typeof window !== "undefined") {
            try {
              const messagesToSave: StoredMessage[] = messages
                .filter(
                  (msg) => msg.role === "user" || msg.role === "assistant",
                )
                .map((msg) => {
                  const text = getMessageText(msg as ChatMessage);
                  const originalId = msg.id.startsWith("prev-")
                    ? msg.id.replace("prev-", "")
                    : msg.id;
                  return {
                    id: originalId,
                    role: msg.role as "user" | "assistant",
                    text,
                    timestamp: Date.now(),
                  };
                })
                .filter((msg) => msg.text.length > 0);

              const latestMessages = messagesToSave.slice(-MAX_STORED_MESSAGES);
              localStorage.setItem(
                STORED_MESSAGES_KEY,
                JSON.stringify(latestMessages),
              );
            } catch (err) {
              console.error("Failed to save messages to localStorage:", err);
            }
          }
        }
      }
    }
  }, [messages, status, logToDiscord, getMessageText]);

  const isLoading = status === "submitted" || status === "streaming";

  const dispatchMessage = (rawText: string) => {
    const messageText = rawText.trim();
    if (!messageText || isLoading || isOffline || isRateLimited) return;

    // Short client-side double-click cooldown on inline contact page
    if (inline && isCoolingDown) {
      setNotice("Hold on a second before sending another message.");
      return;
    }

    // Client-side pre-check so normal users get instant feedback without wasting API calls
    const previousUserMessages = messages
      .filter((m) => m.role === "user")
      .map((m) => getMessageText(m as ChatMessage));

    const spamReason = detectChatSpam({
      text: messageText,
      previousUserMessages,
      honeypot: antiSpamRef.current.honeypot,
      startedAt: null,
    });

    if (spamReason) {
      setNotice(
        spamReason === "duplicate-flood"
          ? "You just sent that same message. Try adding a bit more detail."
          : spamReason === "too-many-links"
            ? "Please keep messages to 2 links or fewer."
            : "Message blocked by spam protection. Please enter a normal inquiry.",
      );
      return;
    }

    setNotice(null);
    clearServerNotice?.();
    clearError?.();
    setInput("");
    if (inline) {
      setIsCoolingDown(true);
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
      cooldownTimerRef.current = setTimeout(() => {
        setIsCoolingDown(false);
      }, CLIENT_COOLDOWN_MS);
    }

    sendMessage({ text: messageText });

    logToDiscord(messageText, "user").catch((err) => {
      console.error("Failed to log user message to Discord:", err);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatchMessage(input);
    // Keep keyboard focus in the chat box (including when clicking the Send button)
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleClearSession = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(STORED_MESSAGES_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    resetDiscordThread?.();
    setPreviousMessagesTimestamp(null);
    setMessages([] as typeof messages);
    setNotice(null);
    clearServerNotice?.();
    clearError?.();
  };

  const statusText = isOffline
    ? "Offline"
    : isRateLimited
      ? inline
        ? `IR-AGENT // COOLDOWN (${formatCountdown(rateLimitRemainingSec)})`
        : `Wait ${formatCountdown(rateLimitRemainingSec)}`
      : inline
        ? "IR-AGENT // ONLINE"
        : "Online";

  const shell = (
    <div
      className={
        inline
          ? "ir-chat-console relative mx-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200/90 bg-white/95 shadow-[0_24px_80px_rgba(6,10,20,0.12)] backdrop-blur-xl dark:border-sky-400/25 dark:bg-[#091020]/90 dark:shadow-[0_28px_90px_rgba(0,0,0,0.7)]"
          : "flex h-[600px] w-[400px] flex-col overflow-hidden rounded-b-xl border-2 border-t-0 border-zinc-400 bg-zinc-200 shadow-2xl dark:border-zinc-600 dark:bg-zinc-800"
      }
    >
      {/* Top luminous gradient hairline for inline cybernetic console */}
      {inline && (
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-linear-to-r from-brand via-[#48d8ff] to-brand-accent"
        />
      )}

      {/* Status bar */}
      <div
        className={
          inline
            ? "flex items-center justify-between gap-3 border-b border-zinc-200/80 bg-zinc-50/90 px-4 py-3 dark:border-white/10 dark:bg-[#060b17]/90 sm:px-5 sm:py-3.5"
            : "flex items-center justify-between border-b border-zinc-300 bg-zinc-300 px-4 py-1.5 dark:border-zinc-700 dark:bg-zinc-800"
        }
      >
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-2.5 w-2.5 items-center justify-center">
            {isOffline ? (
              <span className="h-2 w-2 rounded-full bg-red-500" />
            ) : isRateLimited ? (
              <>
                <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-amber-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
              </>
            ) : (
              <>
                <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </>
            )}
          </div>
          <span
            className={
              inline
                ? "font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-700 dark:text-sky-200"
                : "text-xs font-medium text-zinc-700 dark:text-zinc-300"
            }
          >
            {statusText}
          </span>
        </div>

        {inline && (
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400"
              title="Encrypted in transit and delivered only to the Infinite Robots team"
            >
              <Lock className="h-3 w-3 text-brand-accent" aria-hidden="true" />
              Secure
            </span>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearSession}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 transition-colors hover:border-red-300 hover:text-red-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-red-400/40 dark:hover:text-red-300"
                aria-label="Clear chat history"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Messages area */}
      <div
        className={
          inline
            ? "min-h-0 flex-1 overflow-y-auto overscroll-contain bg-linear-to-b from-zinc-50/60 to-white p-4 dark:from-[#080f1f] dark:to-[#070b16] sm:p-7"
            : "min-h-0 flex-1 overflow-y-auto overscroll-contain bg-zinc-200 p-5 dark:bg-zinc-900/50"
        }
        ref={messagesContainerRef}
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {isOffline ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-200 dark:bg-white/10">
                <Bot className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Chat service offline, try again later.
              </p>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-6">
            <div className="max-w-md text-center">
              <div
                className={
                  inline
                    ? "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/20 bg-linear-to-br from-brand to-brand-accent text-white shadow-[0_8px_28px_rgba(0,108,221,0.35)]"
                    : "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-300 dark:bg-zinc-700"
                }
              >
                <Bot
                  className={
                    inline
                      ? "h-7 w-7 text-white"
                      : "h-6 w-6 text-zinc-700 dark:text-zinc-400"
                  }
                />
              </div>
              <p className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                Hi! How can we help?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Ask us about our services, pricing, or tell us about your
                project. Leave your email or phone number and our engineers will
                follow up.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, index) => {
              const messageText = getMessageText(message as ChatMessage);
              const isPreviousMessage = message.id.startsWith("prev-");
              const isLastPreviousMessage =
                isPreviousMessage &&
                (index === messages.length - 1 ||
                  !messages[index + 1]?.id.startsWith("prev-"));

              return (
                <div key={message.id}>
                  <div
                    className={`flex items-end gap-2.5 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {inline && message.role === "assistant" && (
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-accent/30 bg-brand-accent/15 text-brand-strong dark:text-[#48d8ff]"
                      >
                        <Bot className="h-4 w-4" />
                      </span>
                    )}
                    <div
                      className={
                        inline
                          ? `max-w-[82%] break-words rounded-2xl px-4 py-3 shadow-xs ${
                              message.role === "user"
                                ? "rounded-br-sm bg-linear-to-br from-brand to-[#0a82e0] text-white shadow-[0_6px_20px_rgba(0,108,221,0.25)]"
                                : "rounded-bl-sm border border-zinc-200/90 bg-white text-zinc-900 dark:border-white/10 dark:bg-[#0f182e] dark:text-zinc-100"
                            }`
                          : `max-w-[80%] break-words rounded-xl px-4 py-2.5 shadow-sm ${
                              message.role === "user"
                                ? "bg-zinc-500 text-white ring-1 ring-zinc-400 dark:bg-zinc-600 dark:ring-zinc-500"
                                : "bg-zinc-100 text-zinc-900 ring-1 ring-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:ring-zinc-700"
                            }`
                      }
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words sm:text-[15px]">
                        {messageText}
                      </p>
                    </div>
                  </div>

                  {isLastPreviousMessage && previousMessagesTimestamp && (
                    <div className="my-5 flex items-center gap-3">
                      <div className="flex-1 border-t border-zinc-300 dark:border-white/15" />
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        Resuming chat session from{" "}
                        {new Date(
                          previousMessagesTimestamp,
                        ).toLocaleDateString()}
                      </span>
                      <div className="flex-1 border-t border-zinc-300 dark:border-white/15" />
                    </div>
                  )}
                </div>
              );
            })}
            {isLoading && (
              <div className="flex items-end gap-2.5 justify-start">
                {inline && (
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-accent/30 bg-brand-accent/15 text-brand-strong dark:text-[#48d8ff]"
                  >
                    <Bot className="h-4 w-4" />
                  </span>
                )}
                <div className="rounded-2xl border border-zinc-200/90 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#0f182e]">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-accent" />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live rate-limit countdown banner */}
      {isRateLimited && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-3 border-t border-amber-300/60 bg-amber-50/95 px-5 py-3 text-xs font-medium text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200"
        >
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              You&rsquo;re sending messages a bit fast. You can send another
              message in{" "}
              <strong className="font-mono font-semibold">
                {formatCountdown(rateLimitRemainingSec)}
              </strong>
              .
            </span>
          </span>
        </div>
      )}

      {/* Inline spam or validation notice banner */}
      {activeNotice && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 border-t border-amber-300/60 bg-amber-50/95 px-5 py-2.5 text-xs font-medium text-amber-900 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200"
        >
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {activeNotice}
          </span>
          <button
            type="button"
            onClick={() => {
              setNotice(null);
              clearServerNotice?.();
            }}
            className="cursor-pointer font-mono text-[11px] underline underline-offset-2 opacity-80 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className={
          inline
            ? "relative flex items-center gap-2 border-t border-zinc-200/80 bg-zinc-50/90 p-3 dark:border-white/10 dark:bg-[#060b17]/95 sm:gap-3 sm:p-4 sm:px-5"
            : "flex gap-2 border-t border-zinc-300 bg-zinc-200 p-4 dark:border-zinc-700 dark:bg-zinc-800"
        }
      >
        {/* Honeypot input: hidden from humans & screen readers, catches form/chat bots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor={CHAT_HONEYPOT_FIELD}>Company URL</label>
          <input
            id={CHAT_HONEYPOT_FIELD}
            name={CHAT_HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            onChange={(e) => {
              antiSpamRef.current.honeypot = e.target.value;
            }}
          />
        </div>

        <input
          ref={inputRef}
          data-chat-input
          type="text"
          aria-label="Message"
          enterKeyHint="send"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (notice) setNotice(null);
          }}
          placeholder={
            isRateLimited
              ? `Rate limited. Wait ${formatCountdown(rateLimitRemainingSec)}...`
              : "Type your message..."
          }
          maxLength={MAX_MESSAGE_LENGTH}
          disabled={
            inline
              ? isOffline || isRateLimited
              : isLoading || isOffline || isRateLimited
          }
          className={
            inline
              ? "min-w-0 flex-1 rounded-xl border border-zinc-300/90 bg-white px-4 py-3 text-base text-zinc-900 sm:text-sm placeholder:text-zinc-400 transition-all focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/25 disabled:opacity-50 dark:border-white/15 dark:bg-[#0d162a] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-[#48d8ff]"
              : "flex-1 rounded-lg border-2 border-zinc-400 bg-zinc-100 px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:bg-zinc-800 dark:focus:ring-zinc-500/20 disabled:opacity-50"
          }
        />

        {inline && input.length > MAX_MESSAGE_LENGTH - 250 && (
          <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
            {MAX_MESSAGE_LENGTH - input.length}
          </span>
        )}

        <button
          type="submit"
          disabled={
            isLoading ||
            !input.trim() ||
            isOffline ||
            isCoolingDown ||
            isRateLimited
          }
          aria-label="Send message"
          className={
            inline
              ? "ir-btn-sheen inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-brand to-brand-accent px-5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,108,221,0.35)] transition-all hover:shadow-[0_0_28px_rgba(72,216,255,0.55)] disabled:cursor-not-allowed disabled:opacity-45"
              : "flex items-center justify-center rounded-lg bg-zinc-500 px-4 py-2 text-white transition-colors hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-600 dark:hover:bg-zinc-500"
          }
        >
          {isRateLimited ? (
            <span className="font-mono text-xs">
              {formatCountdown(rateLimitRemainingSec)}
            </span>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {inline && <span className="hidden sm:inline">Send</span>}
            </>
          )}
        </button>
      </form>
    </div>
  );

  if (inline) return shell;

  return (
    <div className="fixed left-0 top-16 z-50 w-full">
      <div className="container mx-auto pl-3">{shell}</div>
    </div>
  );
}

/**
 * Floating chat widget wrapper (retained for context-driven usage & tests).
 */
export function ChatWidget() {
  const { isOpen } = useChatContext();
  if (!isOpen) return null;
  return <ChatConsole inline={false} isOpen={isOpen} />;
}
