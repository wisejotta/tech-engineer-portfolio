const scriptTagRegex = /<\s*\/?\s*script[^>]*>/gi
const angleBracketRegex = /[<>]/g

export function sanitizeString(value: string) {
  return value
    .replace(scriptTagRegex, "")
    .replace(angleBracketRegex, "")
    .trim()
}

export function sanitizeUnknown<T>(input: T): T {
  if (typeof input === "string") {
    return sanitizeString(input) as T
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeUnknown(item)) as T
  }

  if (input && typeof input === "object") {
    const next: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      next[key] = sanitizeUnknown(value)
    }
    return next as T
  }

  return input
}
