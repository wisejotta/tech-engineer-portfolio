type Bucket = {
  count: number
  resetAt: number
}

const buckets = new Map<string, Bucket>()

export function applyRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  const current = buckets.get(key)

  if (!current || now > current.resetAt) {
    const next: Bucket = { count: 1, resetAt: now + windowMs }
    buckets.set(key, next)
    return { allowed: true, remaining: limit - 1, resetAt: next.resetAt }
  }

  current.count += 1
  buckets.set(key, current)
  const remaining = Math.max(0, limit - current.count)
  return { allowed: current.count <= limit, remaining, resetAt: current.resetAt }
}

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return request.headers.get("x-real-ip") || "unknown"
}
