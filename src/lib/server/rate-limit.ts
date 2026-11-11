import { createHash, randomBytes } from "node:crypto";

export interface RateLimitResult {
  ok: boolean;
  /** Seconds until the caller may try again. 0 when `ok`. */
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string): RateLimitResult;
}

interface Options {
  limit: number;
  windowMs: number;
  /** Injected in tests. */
  now?: () => number;
  /** Upper bound on tracked callers, so the map cannot grow without limit. */
  maxKeys?: number;
}

/**
 * A fixed-window counter held in memory.
 *
 * This is a courtesy brake, not the spending control. On a serverless host
 * each instance keeps its own counts and they reset on a cold start, so the
 * real ceiling on cost is the spend limit set in each provider's console.
 *
 * Callers are identified by a salted hash that changes on every restart, so
 * no network address is kept, written or logged.
 */
export function createRateLimiter(options: Options): RateLimiter {
  const { limit, windowMs, now = Date.now, maxKeys = 5_000 } = options;
  const salt = randomBytes(16);
  const windows = new Map<string, { start: number; count: number }>();

  return {
    check(key) {
      const time = now();
      const hashed = createHash("sha256").update(salt).update(key).digest("base64");

      if (windows.size >= maxKeys) {
        for (const [k, w] of windows) if (time - w.start >= windowMs) windows.delete(k);
        if (windows.size >= maxKeys) windows.clear();
      }

      const current = windows.get(hashed);
      if (!current || time - current.start >= windowMs) {
        windows.set(hashed, { start: time, count: 1 });
        return { ok: true, retryAfterSeconds: 0 };
      }
      if (current.count >= limit) {
        return { ok: false, retryAfterSeconds: Math.ceil((current.start + windowMs - time) / 1000) };
      }
      current.count += 1;
      return { ok: true, retryAfterSeconds: 0 };
    },
  };
}
