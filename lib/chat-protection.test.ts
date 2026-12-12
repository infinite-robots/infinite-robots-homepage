import { describe, expect, it } from "vitest";
import {
  detectChatSpam,
  isAllowedOrigin,
  MIN_CHAT_DWELL_MS,
} from "./chat-protection";

describe("detectChatSpam", () => {
  const now = 1_700_000_010_000;
  const validStartedAt = now - MIN_CHAT_DWELL_MS - 500;

  it("allows normal project inquiry messages", () => {
    expect(
      detectChatSpam(
        {
          text: "Hi! We want to automate invoice reconciliation with an AI agent.",
          previousUserMessages: ["Hello"],
          honeypot: "",
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBeNull();
  });

  it("rejects filled honeypot field", () => {
    expect(
      detectChatSpam(
        {
          text: "Hello",
          honeypot: "https://spam.example",
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBe("honeypot");
  });

  it("rejects impossibly fast submissions", () => {
    expect(
      detectChatSpam(
        {
          text: "Hello",
          honeypot: "",
          startedAt: now - 300,
        },
        now,
      ),
    ).toBe("too-fast");
  });

  it("rejects messages with more than two links", () => {
    expect(
      detectChatSpam(
        {
          text: "Check https://a.com https://b.com and www.c.com",
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBe("too-many-links");
  });

  it("rejects excessive repeated characters", () => {
    expect(
      detectChatSpam(
        {
          text: "heyyyyyyyyyyyyyyyyy",
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBe("repeated-chars");
  });

  it("rejects spam solicitation patterns", () => {
    expect(
      detectChatSpam(
        {
          text: "We can help you buy backlinks for your site today!",
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBe("spam-pattern");
  });

  it("rejects duplicate flood messages", () => {
    expect(
      detectChatSpam(
        {
          text: "ping",
          previousUserMessages: ["ping", "PING"],
          startedAt: validStartedAt,
        },
        now,
      ),
    ).toBe("duplicate-flood");
  });
});

describe("isAllowedOrigin", () => {
  it("allows same-host origins", () => {
    const req = {
      headers: new Headers({
        host: "infinite-robots.com",
        origin: "https://infinite-robots.com",
      }),
    };
    expect(isAllowedOrigin(req)).toBe(true);
  });

  it("allows localhost origins", () => {
    const req = {
      headers: new Headers({
        host: "localhost:3000",
        origin: "http://localhost:3000",
      }),
    };
    expect(isAllowedOrigin(req)).toBe(true);
  });

  it("blocks third-party origins", () => {
    const req = {
      headers: new Headers({
        host: "infinite-robots.com",
        origin: "https://evil-bot.example",
      }),
    };
    expect(isAllowedOrigin(req)).toBe(false);
  });

  it("blocks requests missing Origin and Referer", () => {
    const req = {
      headers: new Headers({
        host: "infinite-robots.com",
      }),
    };
    expect(isAllowedOrigin(req)).toBe(false);
  });
});
