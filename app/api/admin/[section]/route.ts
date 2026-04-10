import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getSectionContent, replaceSectionContent } from "@/lib/portfolio-content-service"
import type { SectionKey } from "@/lib/portfolio-sections"
import { applyRateLimit, getClientIp } from "@/lib/rate-limit"
import { sanitizeUnknown } from "@/lib/sanitize"
import { logApiEvent } from "@/lib/observability"

const sectionSet = new Set(["projects", "capabilities", "experiences", "education", "contactLinks"])
const payloadSchema = z.object({
  items: z.array(z.record(z.string(), z.any())),
})

function isAuthorized(req: NextRequest) {
  const bearer = req.headers.get("authorization")?.replace("Bearer ", "")
  const token = req.headers.get("x-admin-token") || bearer
  return Boolean(process.env.ADMIN_API_TOKEN && token === process.env.ADMIN_API_TOKEN)
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ section: string }> }) {
  const ip = getClientIp(req)
  const limit = applyRateLimit(`admin-read:${ip}`, 60, 60_000)
  if (!limit.allowed) {
    logApiEvent("warn", "rate_limit_exceeded_admin_read", { ip })
    return NextResponse.json({ error: "Too Many Requests" }, { status: 429 })
  }
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { section } = await params
  if (!sectionSet.has(section)) return NextResponse.json({ error: "Invalid section" }, { status: 404 })
  const items = await getSectionContent<Record<string, unknown>>(section as SectionKey)
  logApiEvent("info", "admin_section_read", { section, ip, count: items.length })
  return NextResponse.json(items)
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ section: string }> }) {
  const ip = getClientIp(req)
  const limit = applyRateLimit(`admin-write:${ip}`, 30, 60_000)
  if (!limit.allowed) {
    logApiEvent("warn", "rate_limit_exceeded_admin_write", { ip })
    return NextResponse.json({ error: "Too Many Requests" }, { status: 429 })
  }
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { section } = await params
  if (!sectionSet.has(section)) return NextResponse.json({ error: "Invalid section" }, { status: 404 })
  const parsed = payloadSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const sanitized = sanitizeUnknown(parsed.data.items)
  const updated = await replaceSectionContent(section as SectionKey, sanitized)
  logApiEvent("info", "admin_section_write", { section, ip, count: updated.length })
  return NextResponse.json({ items: updated })
}
