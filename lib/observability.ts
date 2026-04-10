type LogLevel = "info" | "warn" | "error"

export function logApiEvent(
  level: LogLevel,
  event: string,
  metadata: Record<string, unknown> = {},
) {
  const payload = {
    ts: new Date().toISOString(),
    level,
    event,
    ...metadata,
  }

  if (level === "error") {
    console.error(JSON.stringify(payload))
    return
  }

  if (level === "warn") {
    console.warn(JSON.stringify(payload))
    return
  }

  console.info(JSON.stringify(payload))
}
