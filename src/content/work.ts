export interface Project {
  id: string
  title: string
  year: string
  description: string
  tags: string[]
  visual: string
  liveUrl?: string
  repoUrl?: string
  technicalHighlights: string[]
}

export const projects: Project[] = []

export const getProjectById = (id: string): Project | undefined =>
  projects.find((project) => project.id === id)
