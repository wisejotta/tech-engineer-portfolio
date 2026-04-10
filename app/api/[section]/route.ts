import { NextResponse } from "next/server"
import { getSectionContent } from "@/lib/portfolio-content-service"
import { applyRateLimit, getClientIp } from "@/lib/rate-limit"
import { logApiEvent } from "@/lib/observability"

const publicSections = new Set(["projects", "capabilities", "experiences", "education", "contactLinks"])
export const revalidate = 300

export async function GET(request: Request, { params }: { params: Promise<{ section: string }> }) {
  const ip = getClientIp(request)
  const limit = applyRateLimit(`public:${ip}`, 120, 60_000)
  if (!limit.allowed) {
    logApiEvent("warn", "rate_limit_exceeded_public", { ip })
    return NextResponse.json({ error: "Too Many Requests" }, { status: 429 })
  }

  const { section } = await params
  if (!publicSections.has(section)) {
    return NextResponse.json({ error: "Invalid section" }, { status: 404 })
  }

  const data = await getSectionContent<Record<string, unknown>>(section as "projects")
  const published = data
    .filter((item) => item.isPublished !== false)
    .sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0))

  logApiEvent("info", "public_section_read", { section, ip, count: published.length })
  return NextResponse.json(published, {
    headers: {
      "X-RateLimit-Remaining": String(limit.remaining),
      "X-RateLimit-Reset": String(limit.resetAt),
    },
  })
}
