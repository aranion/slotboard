import { boards } from '@slotboard/fixtures'
import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/shared'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return boards.map((board) => ({
    url: `${siteUrl}/b/${board.slug}`,
    lastModified: new Date(board.createdAt),
    changeFrequency: 'weekly',
    priority: 0.7
  }))
}
