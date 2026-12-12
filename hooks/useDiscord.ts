"use client";

import { type RefObject, useCallback, useState, useEffect } from "react";
import {
  CHAT_HONEYPOT_FIELD,
  CHAT_STARTED_AT_FIELD,
} from "@/lib/chat-protection";
import type { ChatAntiSpamState } from "./useAIChat";

const DISCORD_THREAD_ID_KEY = "ir-discord-thread-id";

/**
 * Hook for Discord logging functionality
 * Handles thread creation and message logging to Discord
 * Tracks offline state based on 5xx / network failures (not 400/429 spam/rate-limit blocks)
 * Persists discordThreadId in localStorage
 */
export function useDiscord(
  chatId: string | undefined,
  antiSpamRef?: RefObject<ChatAntiSpamState>,
) {
  const [discordThreadId, setDiscordThreadId] = useState<string | null>(null);
  const [isDiscordOffline, setIsDiscordOffline] = useState(false);

  // Load discordThreadId from localStorage on mount
  // This is intentional - we're loading initial state from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(DISCORD_THREAD_ID_KEY);
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDiscordThreadId(stored);
      }
    }
  }, []);

  // Save discordThreadId to localStorage when it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (discordThreadId) {
        localStorage.setItem(DISCORD_THREAD_ID_KEY, discordThreadId);
      } else {
        localStorage.removeItem(DISCORD_THREAD_ID_KEY);
      }
    }
  }, [discordThreadId]);

  // Get or create Discord thread (only called when needed for logging)
  const getOrCreateDiscordThread = useCallback(
    async (firstMessage?: string): Promise<string | null> => {
      // If we already have a thread ID, use it
      if (discordThreadId) {
        return discordThreadId;
      }

      // Need chatId to create thread
      if (!chatId) {
        return null;
      }

      // Create a new thread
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

        // Success - clear offline state
        setIsDiscordOffline(false);

        const data = await response.json();
        if (data.threadId) {
          setDiscordThreadId(data.threadId);
          return data.threadId;
        }
        return null;
      } catch (error) {
        console.error("Error creating Discord thread:", error);
        setIsDiscordOffline(true);
        return null;
      }
    },
    [discordThreadId, chatId, antiSpamRef],
  );

  // Log message to Discord (completely separate from AI chat)
  const logToDiscord = useCallback(
    async (content: string, role: "user" | "assistant") => {
      // Get or create thread if needed
      let threadId = discordThreadId;
      if (!threadId && chatId) {
        threadId = await getOrCreateDiscordThread(content);
      }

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
          // Success - clear offline state
          setIsDiscordOffline(false);
        }
      } catch (error) {
        console.error("Error logging to Discord:", error);
        setIsDiscordOffline(true);
      }
    },
    [discordThreadId, chatId, getOrCreateDiscordThread, antiSpamRef],
  );

  return {
    logToDiscord,
    discordThreadId,
    isDiscordOffline,
  };
}
