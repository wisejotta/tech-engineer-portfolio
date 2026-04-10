import { promises as fs } from "fs"
import path from "path"
import { defaultPortfolioContent } from "@/lib/portfolio-defaults"
import type { PortfolioContent } from "@/lib/portfolio-types"

const dataFilePath = path.join(process.cwd(), "data", "portfolio-content.json")

async function ensureDataFile() {
  const dir = path.dirname(dataFilePath)
  await fs.mkdir(dir, { recursive: true })
  try {
    await fs.access(dataFilePath)
  } catch {
    await fs.writeFile(dataFilePath, JSON.stringify(defaultPortfolioContent, null, 2), "utf-8")
  }
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  await ensureDataFile()
  try {
    const raw = await fs.readFile(dataFilePath, "utf-8")
    return JSON.parse(raw) as PortfolioContent
  } catch {
    return defaultPortfolioContent
  }
}

export async function updatePortfolioContent(nextContent: PortfolioContent) {
  await ensureDataFile()
  await fs.writeFile(dataFilePath, JSON.stringify(nextContent, null, 2), "utf-8")
}
