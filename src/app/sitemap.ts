import type { MetadataRoute } from 'next'

import { projects } from '@/content/work'
import { getSiteOrigin } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin()

  return [
    {
      url: origin,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${origin}/work/${project.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
