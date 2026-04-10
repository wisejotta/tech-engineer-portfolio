import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getPortfolioContent, updatePortfolioContent } from "@/lib/portfolio-content-service"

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
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const content = await getPortfolioContent()
  return NextResponse.json(content)
}

export async function PUT(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const parsed = requestSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  await updatePortfolioContent(parsed.data)
  return NextResponse.json({ ok: true })
}
