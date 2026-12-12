/**
 * Best-effort, in-memory fixed-window rate limiter.
 *
 * State lives in the module scope of each serverless/edge instance, so a
 * determined attacker spread across many instances can exceed the limit. It
 * still stops the common case (one client hammering an endpoint) without
 * needing an external store.
 */
export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function isRateLimited(
    key: string,
    now: number = Date.now(),
  ): boolean {
    // Drop expired entries so the map can't grow without bound.
    if (hits.size > 5_000) {
      for (const [k, entry] of hits) {
        if (entry.resetAt <= now) hits.delete(k);
      }
    }

    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }

    entry.count += 1;
    return entry.count > limit;
  };
}

/**
 * Multi-window rate limiter returning whether a request is blocked along with
 * a Retry-After duration in seconds. Useful for pairing a tight burst limit
 * with sustained and hourly ceilings.
 */
export function createMultiWindowRateLimiter(
  windows: Array<{ limit: number; windowMs: number }>,
) {
  const stores = windows.map((w) => ({
    ...w,
    hits: new Map<string, { count: number; resetAt: number }>(),
  }));

  return function checkRateLimit(
    key: string,
    now: number = Date.now(),
  ): { limited: boolean; retryAfterSec: number } {
    let maxRetryMs = 0;

    for (const store of stores) {
      if (store.hits.size > 5_000) {
        for (const [k, entry] of store.hits) {
          if (entry.resetAt <= now) store.hits.delete(k);
        }
      }

      const entry = store.hits.get(key);
      if (entry && entry.resetAt > now && entry.count >= store.limit) {
        maxRetryMs = Math.max(maxRetryMs, entry.resetAt - now);
      }
    }

    if (maxRetryMs > 0) {
      return {
        limited: true,
        retryAfterSec: Math.max(1, Math.ceil(maxRetryMs / 1000)),
      };
    }

    for (const store of stores) {
      const entry = store.hits.get(key);
      if (!entry || entry.resetAt <= now) {
        store.hits.set(key, { count: 1, resetAt: now + store.windowMs });
      } else {
        entry.count += 1;
      }
    }

    return { limited: false, retryAfterSec: 0 };
  };
}

export function getClientIP(req: Request): string | null {
  // On Vercel, x-forwarded-for is set by the platform; its first entry is
  // the client. The others cover local dev and other proxies.
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return (
    req.headers.get("x-real-ip") ?? req.headers.get("cf-connecting-ip") ?? null
  );
}

export function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
  });
}

export function tooManyRequests(retryAfterSec?: number): Response {
  const retryText =
    retryAfterSec && retryAfterSec > 0
      ? `Too many requests. Please wait ${retryAfterSec}s and try again.`
      : "Too many requests, please try again later";
  return jsonResponse(
    {
      error: retryText,
      ...(retryAfterSec ? { retryAfterSec } : {}),
    },
    429,
    retryAfterSec ? { "Retry-After": String(retryAfterSec) } : undefined,
  );
}
