import { promises as fs } from "fs"
import path from "path"
import { defaultPortfolioContent } from "@/lib/portfolio-defaults"
import type { PortfolioContent } from "@/lib/portfolio-types"
import type { SectionKey } from "@/lib/portfolio-sections"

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

export async function getSectionContent<T>(section: SectionKey): Promise<T[]> {
  const content = await getPortfolioContent()
  const entries = content[section] as unknown as T[]
  return [...entries]
}

export async function replaceSectionContent<T extends Record<string, unknown>>(
  section: SectionKey,
  items: T[],
) {
  const content = await getPortfolioContent()
  const now = new Date().toISOString()
  const withAudit = items.map((item, index) => ({
    sortOrder: Number(item.sortOrder ?? index),
    isPublished: Boolean(item.isPublished ?? true),
    createdAt: (item.createdAt as string | undefined) ?? now,
    updatedAt: now,
    ...item,
  }))
  ;(content[section] as unknown as T[]) = withAudit as T[]
  await updatePortfolioContent(content)
  return withAudit
}
