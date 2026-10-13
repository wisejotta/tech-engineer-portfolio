import type { MetadataRoute } from "next"

const productionUrl = "https://tech-jetro-da-costa-portfolio.vercel.app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/payments"] }],
    sitemap: `${productionUrl}/sitemap.xml`,
    host: productionUrl,
  }
}
