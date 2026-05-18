import { notFound } from 'next/navigation'

import { getProjectById } from '@/content/work'
import { createProjectOgImage } from '@/lib/ogImage'

export const runtime = 'nodejs'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

interface WorkOpenGraphImageProps {
  params: {
    id: string
  }
}

export default async function WorkOpenGraphImage({
  params,
}: WorkOpenGraphImageProps) {
  const project = getProjectById(params.id)

  if (!project) {
    notFound()
  }

  return createProjectOgImage({
    width: 1200,
    height: 630,
    title: project.title,
    description: project.description,
    visualSrc: project.visual,
  })
}
