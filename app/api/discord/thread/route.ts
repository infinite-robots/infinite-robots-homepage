/**
 * API route to create a Discord thread for a chat session
 * Thread ID is stored client-side in localStorage, so this endpoint just creates new threads
 */

import {
  CHAT_HONEYPOT_FIELD,
  CHAT_STARTED_AT_FIELD,
  detectChatSpam,
  isAllowedOrigin,
} from "@/lib/chat-protection";
import { DISCORD_API } from "@/lib/discord";
import {
  createMultiWindowRateLimiter,
  getClientIP,
  jsonResponse,
  tooManyRequests,
} from "@/lib/rate-limit";

export const runtime = "edge";

// A visitor normally needs one thread per 8h session; allows resets & retries while stopping floods.
const checkRateLimit = createMultiWindowRateLimiter([
  { limit: 6, windowMs: 10 * 60_000 },
  { limit: 15, windowMs: 60 * 60_000 },
]);

// Discord thread type constants
const DISCORD_THREAD_TYPE_PUBLIC = 11;
const DISCORD_AUTO_ARCHIVE_DURATION_24H = 1440; // minutes

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return jsonResponse({ error: "Forbidden origin" }, 403);
    }

    const rate = checkRateLimit(getClientIP(req) ?? "unknown");
    if (rate.limited) {
      return tooManyRequests(rate.retryAfterSec);
    }

    const body = (await req.json()) as Record<string, unknown>;
    const { chatId, firstMessage } = body;

    if (
      typeof firstMessage !== "undefined" &&
      typeof firstMessage !== "string"
    ) {
      return jsonResponse({ error: "firstMessage must be a string" }, 400);
    }

    if (typeof chatId !== "string" || !chatId || chatId.length > 100) {
      return jsonResponse({ error: "chatId is required" }, 400);
    }

    if (typeof firstMessage === "string") {
      const spamReason = detectChatSpam({
        text: firstMessage,
        honeypot: body[CHAT_HONEYPOT_FIELD],
        startedAt: body[CHAT_STARTED_AT_FIELD],
      });
      if (spamReason) {
        console.warn(`Discord thread blocked by spam filter (${spamReason})`);
        return jsonResponse({ error: "Blocked by spam protection" }, 400);
      }
    }

    const botToken = process.env.DISCORD_BOT_TOKEN;
    const channelId = process.env.DISCORD_CHANNEL_ID;

    if (!botToken || !channelId) {
      return jsonResponse({ error: "Discord not configured" }, 500);
    }

    // Create new thread
    const threadName = `Chat ${chatId.slice(0, 8)} - ${new Date().toLocaleDateString()}`;
    const initialMessage = firstMessage
      ? `Chat session started. First message: "${firstMessage.substring(0, 200)}${firstMessage.length > 200 ? "..." : ""}"`
      : "New chat session started";

    const response = await fetch(
      `${DISCORD_API}/channels/${channelId}/threads`,
      {
        method: "POST",
        headers: {
          Authorization: `Bot ${botToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: threadName,
          type: DISCORD_THREAD_TYPE_PUBLIC,
          auto_archive_duration: DISCORD_AUTO_ARCHIVE_DURATION_24H,
          message: {
            content: initialMessage,
            allowed_mentions: { parse: [] },
          },
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Failed to create Discord thread:", error);
      return jsonResponse({ error: "Failed to create thread" }, 500);
    }

    const thread = await response.json();

    return jsonResponse({ threadId: thread.id }, 200);
  } catch (error) {
    console.error("Error in thread creation:", error);
    return jsonResponse({ error: "Internal server error" }, 500);
  }
}
