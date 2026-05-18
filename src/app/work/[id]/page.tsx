import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { WorkDetail } from '@/components/sections/work/WorkDetail'
import { getProjectById } from '@/content/work'
import { getAbsoluteUrl } from '@/lib/site'

interface WorkProjectPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({
  params,
}: WorkProjectPageProps): Promise<Metadata> {
  const project = getProjectById(params.id)

  if (!project) {
    return {}
  }

  const visualUrl = getAbsoluteUrl(project.visual)

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: visualUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [visualUrl],
    },
  }
}

export default function WorkProjectPage({ params }: WorkProjectPageProps) {
  const project = getProjectById(params.id)

  if (!project) {
    notFound()
  }

  return <WorkDetail project={project} />
}
