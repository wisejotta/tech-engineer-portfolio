import type { MetadataRoute } from 'next'

const siteUrl = 'https://tech-jetro-da-costa-portfolio.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
