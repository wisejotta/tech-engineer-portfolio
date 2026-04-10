import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getPortfolioContent, updatePortfolioContent } from "@/lib/portfolio-content-service"
import { applyRateLimit, getClientIp } from "@/lib/rate-limit"
import { sanitizeUnknown } from "@/lib/sanitize"
import { logApiEvent } from "@/lib/observability"

const requestSchema = z.object({
  projects: z.array(z.any()),
  capabilities: z.array(z.any()),
  experiences: z.array(z.any()),
  education: z.array(z.any()),
  contactLinks: z.array(z.any()),
})

function isAuthorized(req: NextRequest) {
  const token = req.headers.get("x-admin-token")
  return Boolean(process.env.ADMIN_API_TOKEN && token === process.env.ADMIN_API_TOKEN)
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req)
  const limit = applyRateLimit(`admin-content-read:${ip}`, 30, 60_000)
  if (!limit.allowed) return NextResponse.json({ error: "Too Many Requests" }, { status: 429 })
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const content = await getPortfolioContent()
  logApiEvent("info", "admin_content_read", { ip })
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const content = await getPortfolioContent()
  return NextResponse.json(content)
}

export async function PUT(req: NextRequest) {
  const ip = getClientIp(req)
  const limit = applyRateLimit(`admin-content-write:${ip}`, 15, 60_000)
  if (!limit.allowed) return NextResponse.json({ error: "Too Many Requests" }, { status: 429 })
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const parsed = requestSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  await updatePortfolioContent(sanitizeUnknown(parsed.data))
  logApiEvent("info", "admin_content_write", { ip })
  return NextResponse.json({ ok: true })
}
