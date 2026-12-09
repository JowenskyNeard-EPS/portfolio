export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  year?: string
  description: string
  tags: string[]
  visual?: string
  links?: ProjectLink[]
  technicalHighlights: string[]
  whyItMatters: string
  metrics: ProjectMetric[]
}

export const projects: Project[] = [
  {
    id: 'design-system',
    title: 'Design system',
    description:
      'OKLCH tokens that generate dark and light themes, with contrast, screenshot and accessibility checks in CI.',
    tags: ['OKLCH', 'Storybook', 'Playwright', 'axe-core', 'CSS custom properties'],
    links: [
      { label: 'Storybook', href: 'https://storybook.jowensky.com' },
      { label: 'Source', href: 'https://github.com/JowenskyNeard-EPS/portfolio' },
    ],
    technicalHighlights: [
      'Color is defined once in OKLCH. A build script generates the CSS for both themes, with an sRGB fallback.',
      'CI fails on token drift and on any text or UI pair below WCAG 4.5:1 or 3:1 in either theme.',
      'Every story is screenshotted in dark and light in a pinned Playwright Docker image.',
      'Every story and docs page is scanned with axe-core in both themes.',
    ],
    whyItMatters:
      'The design-to-engineering gap matters because something can work perfectly from a technical standpoint but still fall short of what the user actually needs or expects from the experience.',
    metrics: [
      { label: 'Design tokens', value: '87' },
      { label: 'UI components', value: '17' },
      { label: 'Storybook stories', value: '40' },
      { label: 'VRT snapshots', value: '102' },
      { label: 'Accessibility checks', value: '134' },
    ],
  },
]

export const getProjectById = (id: string): Project | undefined =>
  projects.find((project) => project.id === id)
