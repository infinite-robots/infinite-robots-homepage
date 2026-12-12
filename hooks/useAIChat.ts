"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useMemo } from "react";

export interface ChatAntiSpamState {
  honeypot: string;
  startedAt: number | null;
}

/**
 * Hook for chat functionality.
 * Handles transport setup and useChat initialization against /api/chat,
 * attaching anti-spam metadata (honeypot + mount timestamp) on every request.
 */
export function useAIChat(getAntiSpamBody?: () => Record<string, unknown>) {
  const transport = useMemo(() => {
    return new DefaultChatTransport({
      api: "/api/chat",
      body: getAntiSpamBody,
    });
  }, [getAntiSpamBody]);

  const chat = useChat({
    transport,
  });

  return chat;
}
