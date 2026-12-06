import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/shared'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${siteUrl}/boards`,
      changeFrequency: 'weekly',
      priority: 0.8
    }
  ]
}
