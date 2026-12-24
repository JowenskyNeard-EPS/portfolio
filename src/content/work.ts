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
    id: 'agent-console',
    title: 'Agent console',
    description:
      'An AI agent that works billing disputes without being trusted with money. It proposes; policy code and a person decide.',
    tags: ['TypeScript', 'Fastify', 'React', 'SSE', 'SQLite', 'Evals'],
    links: [
      { label: 'Demo', href: 'https://agent-console-56uq.onrender.com' },
      { label: 'Source', href: 'https://github.com/JowenskyNeard-EPS/agent-console' },
    ],
    technicalHighlights: [
      'Refunds run only through an approval gate that re-reads stored events. The amount comes from the approval, never the model.',
      'No refund can be proposed unless the charge was looked up successfully in the same run. The live evals found the gap; the server now refuses before anyone is asked to approve.',
      'Events are append-only, and the UI state is derived from them through a transition table. Live updates stream over SSE with resume.',
      'Seven invariants are checked on every scripted and live eval run. The scripted cases run in CI.',
      'The live model is off by default. It opens only behind a passcode for a short window, with a step cap and a daily token budget.',
    ],
    whyItMatters:
      'The model reads messy customer text and proposes. Policy code it never sees decides what is allowed, and a person makes the call, so when the model is wrong a reviewer sees it before money moves. The live evals proved the point twice: the first real run stopped after one call because the model was never told which charge the ticket was about, and on a ticket whose charge could not be read, the cheaper model still proposed a refund until a server rule refused it.',
    metrics: [
      { label: 'Invariants on every run', value: '7' },
      { label: 'Scripted eval cases in CI', value: '21' },
      { label: 'Live test runs, 2 models', value: '72' },
      { label: 'Invariant violations', value: '0' },
      { label: 'Unread-charge refunds, before to after the gate', value: '5/6 → 0/3' },
    ],
  },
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
