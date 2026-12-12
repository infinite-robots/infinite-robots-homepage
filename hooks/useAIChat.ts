"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface ChatAntiSpamState {
  honeypot: string;
  startedAt: number | null;
}

/**
 * Hook for chat functionality.
 * Handles transport setup and useChat initialization against /api/chat,
 * attaching anti-spam metadata on every request and surfacing HTTP 429
 * retry-after countdowns & 400 validation notices cleanly without tripping
 * the permanent "Offline" screen.
 */
export function useAIChat(getAntiSpamBody?: () => Record<string, unknown>) {
  const [rateLimitRemainingSec, setRateLimitRemainingSec] = useState(0);
  const [serverNotice, setServerNotice] = useState<string | null>(null);

  const customFetch: typeof fetch = useCallback(async (input, init) => {
    const response = await fetch(input, init);

    if (response.status === 429) {
      let retrySec = 0;
      const headerRetry = response.headers.get("Retry-After");
      if (headerRetry) {
        const parsed = Number(headerRetry);
        if (Number.isFinite(parsed) && parsed > 0) {
          retrySec = Math.ceil(parsed);
        }
      }

      try {
        const data = (await response.clone().json()) as {
          retryAfterSec?: number;
          error?: string;
        };
        if (
          typeof data.retryAfterSec === "number" &&
          Number.isFinite(data.retryAfterSec) &&
          data.retryAfterSec > 0
        ) {
          retrySec = Math.ceil(data.retryAfterSec);
        }
      } catch {
        // Non-JSON 429 body
      }

      setServerNotice(null);
      setRateLimitRemainingSec(Math.max(1, retrySec || 30));
    } else if (response.status === 400 || response.status === 403) {
      try {
        const data = (await response.clone().json()) as { error?: string };
        setServerNotice(
          data.error ||
            "Message blocked by spam protection. Please send a normal inquiry.",
        );
      } catch {
        setServerNotice(
          "Message blocked by spam protection. Please send a normal inquiry.",
        );
      }
    } else if (response.ok) {
      setServerNotice(null);
      setRateLimitRemainingSec(0);
    }

    return response;
  }, []);

  const transport = useMemo(() => {
    return new DefaultChatTransport({
      api: "/api/chat",
      body: getAntiSpamBody,
      fetch: customFetch,
    });
  }, [getAntiSpamBody, customFetch]);

  const chat = useChat({
    transport,
  });

  const { clearError } = chat;

  // Tick down the rate-limit timer every second and auto-clear the chat error at 0
  useEffect(() => {
    if (rateLimitRemainingSec <= 0) return;

    const interval = window.setInterval(() => {
      setRateLimitRemainingSec((prev) => {
        if (prev <= 1) {
          clearError();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [rateLimitRemainingSec, clearError]);

  const clearServerNotice = useCallback(() => {
    setServerNotice(null);
    clearError();
  }, [clearError]);

  return {
    ...chat,
    rateLimitRemainingSec,
    serverNotice,
    clearServerNotice,
  };
}
