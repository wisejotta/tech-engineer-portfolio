import type { MetadataRoute } from "next"

const productionUrl = "https://tech-jetro-da-costa-portfolio.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work/audazes", "/work/goodmove", "/work/abc", "/work/infinite-care"].map((path) => ({
    url: `${productionUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }))
}
