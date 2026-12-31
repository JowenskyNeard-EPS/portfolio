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
    id: 'luke-depolo',
    title: 'Luke DePolo',
    year: '2026',
    description:
      'A site for Charleston painter Luke DePolo. You show up on his storefront at night, walk in, and look at his paintings on the wall.',
    tags: ['Next.js', 'React Three Fiber', 'three.js', 'Blender', 'OKLCH', 'Playwright'],
    visual: '/work/luke-depolo.jpg',
    links: [{ label: 'Live site', href: 'https://luke-depolo.vercel.app/' }],
    technicalHighlights: [
      'The storefront and both rooms were modeled in Blender, then the light was baked into textures. The browser just shows the baked light, so it looks rendered but stays light enough for a laptop or a phone.',
      'The site opens on a still render from the same camera. The 3D street loads behind it and fades in, so you never see a blank screen.',
      'Inside, the walls are stone covered in chalk: 19 of his own charcoal drawings turned into chalk, plus tags in his style. 17 of his paintings hang on top.',
      'Walk with the arrow keys or WASD, or tap the floor on a phone. Walk up to a painting and it grows a little, so you know you can click it. Click to see the details and price.',
      'Everything is on the Archive page too: 91 works, with filters for paintings, drawings and what is for sale.',
      'Every PR runs types, lint, token and content checks, unit tests, Playwright with axe, and Lighthouse on a slow phone.',
    ],
    whyItMatters:
      'Most artist sites are a grid of thumbnails. Luke paints big, moody work, so I wanted it to feel like walking into his show at night, not scrolling a store. The hard part was keeping a 3D gallery fast: the first version scored 0.75 on a slow phone, so I started the 3D after the still paints, decoded textures off the main thread and cut the first download almost in half. The home page now scores 0.91 to 0.94, and the archive scores 100.',
    metrics: [
      { label: 'Paintings in the 3D gallery', value: '17' },
      { label: 'Works in the archive', value: '91' },
      { label: 'His drawings on the walls, in chalk', value: '19' },
      { label: 'Archive Lighthouse score', value: '100' },
      { label: 'Home page, slow-phone Lighthouse', value: '0.75 → 0.94' },
    ],
  },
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
