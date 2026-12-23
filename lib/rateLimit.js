const store = new Map();

/**
 * Simple sliding-window rate limiter per IP for public API routes.
 * Note: In multi-instance serverless environments, pair with edge/WAF rate limiting.
 */
export function checkRateLimit(key, { windowMs = 60_000, max = 10 } = {}) {
  const now = Date.now();
  const timestamps = (store.get(key) || []).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= max) {
    store.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  store.set(key, timestamps);

  // Prevent unbounded memory growth
  if (store.size > 5000) {
    for (const [k, list] of store.entries()) {
      if (list.every((ts) => now - ts >= windowMs)) {
        store.delete(k);
      }
    }
  }

  return { allowed: true, remaining: max - timestamps.length };
}

export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}
