import { describe, expect, it } from "vitest";
import { DISCORD_THREAD_TTL_MS, isDiscordThreadExpired } from "./useDiscord";

describe("isDiscordThreadExpired", () => {
  const now = 1_700_000_000_000;

  it("treats missing timestamp (legacy stored thread) as expired", () => {
    expect(isDiscordThreadExpired(null, now)).toBe(true);
    expect(isDiscordThreadExpired(Number.NaN, now)).toBe(true);
  });

  it("keeps threads active within 8 hours", () => {
    expect(isDiscordThreadExpired(now - 60_000, now)).toBe(false);
    expect(isDiscordThreadExpired(now - DISCORD_THREAD_TTL_MS, now)).toBe(
      false,
    );
  });

  it("expires threads after more than 8 hours of inactivity", () => {
    expect(isDiscordThreadExpired(now - DISCORD_THREAD_TTL_MS - 1, now)).toBe(
      true,
    );
    expect(isDiscordThreadExpired(now - 24 * 60 * 60 * 1000, now)).toBe(true);
  });
});
