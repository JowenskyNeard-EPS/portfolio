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

  const visualUrls = project.visual ? [getAbsoluteUrl(project.visual)] : undefined

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: visualUrls,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: visualUrls,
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
