/**
 * Lightweight, zero-dependency anti-spam & origin verification helpers for the
 * public AI chat and Discord logging endpoints.
 */

export const CHAT_HONEYPOT_FIELD = "companyUrl";
export const CHAT_STARTED_AT_FIELD = "startedAt";

/** Minimum time (ms) between chat mount and first message submission. */
export const MIN_CHAT_DWELL_MS = 1_500;
export const MAX_CHAT_LINKS = 2;
const REPEATED_CHAR_PATTERN = /(.)\1{11,}/;

const SPAM_PHRASE_PATTERNS: readonly RegExp[] = [
  /\b(buy\s+backlinks|guest\s+post\s+service|guaranteed\s+#?1\s+seo)\b/i,
  /\b(crypto\s+recovery|recover\s+stolen\s+crypto|forex\s+signals)\b/i,
  /\b(online\s+casino|slot\s+gacor|betting\s+bonus|viagra|cialis)\b/i,
  /\b(dm\s+me\s+on\s+telegram|reach\s+us\s+on\s+whatsapp|t\.me\/)/i,
];

export type ChatSpamReason =
  | "honeypot"
  | "too-fast"
  | "empty"
  | "too-many-links"
  | "repeated-chars"
  | "duplicate-flood"
  | "spam-pattern";

function countLinks(text: string): number {
  return (text.match(/https?:\/\/|www\./gi) ?? []).length;
}

function normalizeForDupCheck(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * Verifies that a browser POST request comes from our own origin.
 * Blocks cross-origin form/fetch abuse from third-party sites.
 */
export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const host = req.headers.get("host");

  // If neither Origin nor Referer is present (e.g. non-browser script hammering
  // the endpoint directly), reject in production while keeping test environments usable.
  const source = origin ?? referer;
  if (!source) {
    return process.env.NODE_ENV === "test";
  }

  try {
    const parsed = new URL(source);
    const hostname = parsed.hostname.toLowerCase();

    if (host) {
      const requestHost = host.split(":")[0].toLowerCase();
      if (hostname === requestHost) return true;
    }

    if (
      hostname === "infinite-robots.com" ||
      hostname === "www.infinite-robots.com" ||
      hostname.endsWith(".vercel.app") ||
      hostname === "localhost" ||
      hostname === "127.0.0.1"
    ) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export function detectChatSpam(
  input: {
    text: string;
    previousUserMessages?: string[];
    honeypot?: unknown;
    startedAt?: unknown;
  },
  now: number = Date.now(),
): ChatSpamReason | null {
  if (typeof input.honeypot === "string" && input.honeypot.trim().length > 0) {
    return "honeypot";
  }

  if (input.startedAt !== undefined && input.startedAt !== null) {
    const started = Number(input.startedAt);
    if (Number.isFinite(started) && now - started < MIN_CHAT_DWELL_MS) {
      return "too-fast";
    }
  }

  const trimmed = input.text.trim();
  if (!trimmed) return "empty";

  if (countLinks(trimmed) > MAX_CHAT_LINKS) {
    return "too-many-links";
  }

  if (REPEATED_CHAR_PATTERN.test(trimmed)) {
    return "repeated-chars";
  }

  if (SPAM_PHRASE_PATTERNS.some((pattern) => pattern.test(trimmed))) {
    return "spam-pattern";
  }

  if (input.previousUserMessages && input.previousUserMessages.length >= 2) {
    const normalized = normalizeForDupCheck(trimmed);
    const recent = input.previousUserMessages.slice(-2);
    if (
      recent.length >= 2 &&
      recent.every((msg) => normalizeForDupCheck(msg) === normalized)
    ) {
      return "duplicate-flood";
    }
  }

  return null;
}
