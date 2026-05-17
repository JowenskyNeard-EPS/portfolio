import { notFound } from 'next/navigation'

import { WorkDetail } from '@/components/sections/WorkDetail'
import { getProjectById } from '@/content/work'

interface WorkProjectPageProps {
  params: {
    id: string
  }
}

export default function WorkProjectPage({ params }: WorkProjectPageProps) {
  const project = getProjectById(params.id)

  if (!project) {
    notFound()
  }

  return <WorkDetail project={project} />
}
