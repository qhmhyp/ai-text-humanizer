// In-memory rate limiting for MVP. Note: this resets on serverless cold starts.
// For production, replace with Redis/Vercel KV.

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

const FREE_LIMIT = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    // New window
    const resetAt = now + WINDOW_MS;
    store.set(ip, { count: 1, resetAt });
    return { allowed: true, remaining: FREE_LIMIT - 1, resetAt };
  }

  if (entry.count >= FREE_LIMIT) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  store.set(ip, entry);
  return {
    allowed: true,
    remaining: FREE_LIMIT - entry.count,
    resetAt: entry.resetAt,
  };
}

export function getRemainingUses(ip: string): number {
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now > entry.resetAt) return FREE_LIMIT;
  return Math.max(0, FREE_LIMIT - entry.count);
}
