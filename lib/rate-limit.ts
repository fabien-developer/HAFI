// Simple in-memory rate limiter (per browser session)
// Professional: use Supabase Edge Functions or Upstash Redis for global rate limiting

const attempts = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxAttempts: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxAttempts) {
    return false;
  }

  entry.count += 1;
  return true;
}

export function getRateLimitRemaining(key: string, maxAttempts: number): number {
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < Date.now()) return maxAttempts;
  return Math.max(0, maxAttempts - entry.count);
}
