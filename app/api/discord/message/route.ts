import {
  CHAT_HONEYPOT_FIELD,
  CHAT_STARTED_AT_FIELD,
  detectChatSpam,
  isAllowedOrigin,
} from "@/lib/chat-protection";
import { DISCORD_API, isChatThread, isSnowflake } from "@/lib/discord";
import {
  createMultiWindowRateLimiter,
  getClientIP,
  jsonResponse,
  tooManyRequests,
} from "@/lib/rate-limit";

export const runtime = "edge";

// Covers both user + assistant messages logged per chat turn.
const checkRateLimit = createMultiWindowRateLimiter([
  { limit: 35, windowMs: 60_000 },
  { limit: 120, windowMs: 10 * 60_000 },
]);

// Discord caps message content at 2000 characters; longer text (usually a
// long AI reply) is truncated rather than rejected. Anything past
// MAX_CONTENT_LENGTH isn't a real chat message.
const DISCORD_MESSAGE_MAX_LENGTH = 2000;
const MAX_CONTENT_LENGTH = 20_000;

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return jsonResponse({ error: "Forbidden origin" }, 403);
    }

    // Get client IP address
    const clientIP = getClientIP(req);
    const rate = checkRateLimit(clientIP ?? "unknown");
    if (rate.limited) {
      return tooManyRequests(rate.retryAfterSec);
    }

    const body = (await req.json()) as Record<string, unknown>;
    const { threadId, content, role } = body;

    if (!threadId || !content || !role) {
      return jsonResponse(
        { error: "threadId, content, and role are required" },
        400,
      );
    }

    if (typeof content !== "string" || content.length > MAX_CONTENT_LENGTH) {
      return jsonResponse(
        {
          error: `Content must be a string and less than ${MAX_CONTENT_LENGTH} characters`,
        },
        400,
      );
    }

    // Validate role
    if (role !== "user" && role !== "assistant") {
      return jsonResponse({ error: "role must be 'user' or 'assistant'" }, 400);
    }

    if (role === "user") {
      const spamReason = detectChatSpam({
        text: content,
        honeypot: body[CHAT_HONEYPOT_FIELD],
        startedAt: body[CHAT_STARTED_AT_FIELD],
      });
      if (spamReason) {
        console.warn(`Discord message blocked by spam filter (${spamReason})`);
        return jsonResponse({ error: "Blocked by spam protection" }, 400);
      }
    }

    if (typeof threadId !== "string" || !isSnowflake(threadId)) {
      return jsonResponse({ error: "Invalid threadId" }, 400);
    }

    const botToken = process.env.DISCORD_BOT_TOKEN;
    const channelId = process.env.DISCORD_CHANNEL_ID;

    if (!botToken || !channelId) {
      return jsonResponse({ error: "Discord not configured" }, 500);
    }

    if (!(await isChatThread(threadId, botToken, channelId))) {
      return jsonResponse({ error: "Unknown thread" }, 403);
    }

    // Format message for Discord
    const formattedMessage = formatDiscordMessage({
      content,
      role,
      clientIP,
    });

    // Post message to thread using Bot API
    const response = await fetch(
      `${DISCORD_API}/channels/${threadId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bot ${botToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: formattedMessage,
          // Never let chat text ping @everyone/@here, roles or users.
          allowed_mentions: { parse: [] },
        }),
      },
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Failed to post to Discord:", error);
      return jsonResponse({ error: "Failed to post message" }, 500);
    }

    return jsonResponse({ success: true }, 200);
  } catch (error) {
    console.error("Error posting to Discord:", error);
    return jsonResponse({ error: "Internal server error" }, 500);
  }
}

function formatDiscordMessage(message: {
  content: string;
  role: "user" | "assistant";
  clientIP?: string | null;
}): string {
  const ipLabel = message.clientIP ? ` (${message.clientIP})` : "";
  const header =
    message.role === "user" ? `**User${ipLabel}:**` : `**AI Assistant:**`;
  const formatted = `${header}\n${message.content}`;
  return formatted.length > DISCORD_MESSAGE_MAX_LENGTH
    ? `${formatted.slice(0, DISCORD_MESSAGE_MAX_LENGTH - 1)}…`
    : formatted;
}
