"use client";

import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  CHAT_HONEYPOT_FIELD,
  CHAT_STARTED_AT_FIELD,
} from "@/lib/chat-protection";
import type { ChatAntiSpamState } from "./useAIChat";

export const DISCORD_THREAD_ID_KEY = "ir-discord-thread-id";
export const DISCORD_THREAD_LAST_ACTIVITY_KEY =
  "ir-discord-thread-last-activity";
/** Start a fresh Discord thread if more than 8 hours have elapsed since the last chat activity. */
export const DISCORD_THREAD_TTL_MS = 8 * 60 * 60 * 1000;

export function isDiscordThreadExpired(
  lastActivityMs: number | null,
  now: number = Date.now(),
): boolean {
  if (lastActivityMs === null || !Number.isFinite(lastActivityMs)) {
    return true;
  }
  return now - lastActivityMs > DISCORD_THREAD_TTL_MS;
}

export function clearStoredDiscordThread(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(DISCORD_THREAD_ID_KEY);
    localStorage.removeItem(DISCORD_THREAD_LAST_ACTIVITY_KEY);
  } catch {
    // Ignore storage errors
  }
}

function readActiveStoredThread(now: number = Date.now()): {
  threadId: string;
  lastActivity: number;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const storedId = localStorage.getItem(DISCORD_THREAD_ID_KEY);
    const storedLastActivity = localStorage.getItem(
      DISCORD_THREAD_LAST_ACTIVITY_KEY,
    );
    const lastActivity = storedLastActivity ? Number(storedLastActivity) : null;

    if (!storedId || isDiscordThreadExpired(lastActivity, now)) {
      clearStoredDiscordThread();
      return null;
    }

    return { threadId: storedId, lastActivity: lastActivity as number };
  } catch {
    return null;
  }
}

function persistDiscordThread(
  threadId: string,
  now: number = Date.now(),
): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DISCORD_THREAD_ID_KEY, threadId);
    localStorage.setItem(DISCORD_THREAD_LAST_ACTIVITY_KEY, String(now));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Hook for Discord logging functionality.
 * Handles thread creation and message logging to Discord.
 * Automatically rotates to a new thread if > 8 hours have passed since the last chat.
 * Tracks offline state based on 5xx / network failures (not 400/429 spam/rate-limit blocks).
 */
export function useDiscord(
  chatId: string | undefined,
  antiSpamRef?: RefObject<ChatAntiSpamState>,
) {
  const [discordThreadId, setDiscordThreadId] = useState<string | null>(null);
  const [isDiscordOffline, setIsDiscordOffline] = useState(false);

  // Refs keep active thread & last-activity in sync immediately across rapid
  // user -> assistant message logging without waiting for a React re-render.
  const threadIdRef = useRef<string | null>(null);
  const lastActivityRef = useRef<number | null>(null);

  // Load non-expired discordThreadId from localStorage on mount
  useEffect(() => {
    const active = readActiveStoredThread();
    if (active) {
      threadIdRef.current = active.threadId;
      lastActivityRef.current = active.lastActivity;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDiscordThreadId(active.threadId);
    }
  }, []);

  // Get or create Discord thread (creates a fresh one if > 8h since last activity)
  const getOrCreateDiscordThread = useCallback(
    async (firstMessage?: string): Promise<string | null> => {
      const now = Date.now();

      // Reuse active thread only if it exists AND hasn't exceeded the 8-hour idle TTL
      if (
        threadIdRef.current &&
        !isDiscordThreadExpired(lastActivityRef.current, now)
      ) {
        return threadIdRef.current;
      }

      // Expired (or missing): clear stale thread state before creating a new one
      if (threadIdRef.current) {
        threadIdRef.current = null;
        lastActivityRef.current = null;
        setDiscordThreadId(null);
        clearStoredDiscordThread();
      }

      if (!chatId) {
        return null;
      }

      try {
        const response = await fetch("/api/discord/thread", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chatId,
            firstMessage: firstMessage || "Chat session started",
            [CHAT_HONEYPOT_FIELD]: antiSpamRef?.current?.honeypot ?? "",
            [CHAT_STARTED_AT_FIELD]: antiSpamRef?.current?.startedAt ?? null,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Failed to create Discord thread:", errorText);
          if (response.status >= 500) {
            setIsDiscordOffline(true);
          }
          return null;
        }

        setIsDiscordOffline(false);

        const data = await response.json();
        if (data.threadId) {
          const createdAt = Date.now();
          threadIdRef.current = data.threadId;
          lastActivityRef.current = createdAt;
          setDiscordThreadId(data.threadId);
          persistDiscordThread(data.threadId, createdAt);
          return data.threadId;
        }
        return null;
      } catch (error) {
        console.error("Error creating Discord thread:", error);
        setIsDiscordOffline(true);
        return null;
      }
    },
    [chatId, antiSpamRef],
  );

  // Log message to Discord (completely separate from AI chat)
  const logToDiscord = useCallback(
    async (content: string, role: "user" | "assistant") => {
      const threadId = await getOrCreateDiscordThread(content);

      if (!threadId) {
        return; // Can't log without a thread
      }

      try {
        const response = await fetch("/api/discord/message", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            threadId,
            content,
            role,
            [CHAT_HONEYPOT_FIELD]: antiSpamRef?.current?.honeypot ?? "",
            [CHAT_STARTED_AT_FIELD]: antiSpamRef?.current?.startedAt ?? null,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Failed to log message to Discord:", errorText);
          if (response.status >= 500) {
            setIsDiscordOffline(true);
          }
        } else {
          setIsDiscordOffline(false);
          const activityNow = Date.now();
          lastActivityRef.current = activityNow;
          persistDiscordThread(threadId, activityNow);
        }
      } catch (error) {
        console.error("Error logging to Discord:", error);
        setIsDiscordOffline(true);
      }
    },
    [getOrCreateDiscordThread, antiSpamRef],
  );

  const resetDiscordThread = useCallback(() => {
    threadIdRef.current = null;
    lastActivityRef.current = null;
    setDiscordThreadId(null);
    clearStoredDiscordThread();
  }, []);

  return {
    logToDiscord,
    discordThreadId,
    isDiscordOffline,
    resetDiscordThread,
  };
}
