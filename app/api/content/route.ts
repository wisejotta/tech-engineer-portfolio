import { NextResponse } from "next/server"
import { getPortfolioContent } from "@/lib/portfolio-content-service"

export async function GET() {
  const content = await getPortfolioContent()
  return NextResponse.json(content)
}
