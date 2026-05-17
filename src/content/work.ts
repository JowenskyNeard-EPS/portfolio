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

export const projects: Project[] = [
  {
    id: 'atlas-platform',
    title: 'Atlas Platform',
    year: '2024',
    description:
      'A design system and product shell that turned a fragmented suite into one coherent operating surface.',
    tags: ['Next.js', 'TypeScript', 'Design Systems'],
    visual: '/work/atlas-platform.svg',
    liveUrl: 'https://example.com/atlas',
    repoUrl: 'https://github.com/example/atlas',
    technicalHighlights: [
      'Token-driven theming across 40+ surfaces',
      'SSR with edge-cached marketing routes',
      'Accessibility audit to WCAG 2.2 AA',
    ],
  },
  {
    id: 'signal-dashboard',
    title: 'Signal Dashboard',
    year: '2023',
    description:
      'Real-time operational intelligence for a logistics network — clarity under constant motion.',
    tags: ['React', 'D3', 'WebSockets'],
    visual: '/work/signal-dashboard.svg',
    liveUrl: 'https://example.com/signal',
    technicalHighlights: [
      'Sub-100ms chart updates at 60fps',
      'Custom force layout for lane topology',
      'Role-based views with zero layout shift',
    ],
  },
  {
    id: 'studio-archive',
    title: 'Studio Archive',
    year: '2022',
    description:
      'An editorial archive for a creative studio — restrained typography, cinematic pacing, no noise.',
    tags: ['Next.js', 'GSAP', 'CMS'],
    visual: '/work/studio-archive.svg',
    repoUrl: 'https://github.com/example/studio-archive',
    technicalHighlights: [
      'Headless CMS with preview workflows',
      'Image pipeline with AVIF delivery',
      'Scroll choreography tied to Lenis',
    ],
  },
]

export const getProjectById = (id: string): Project | undefined =>
  projects.find((project) => project.id === id)
