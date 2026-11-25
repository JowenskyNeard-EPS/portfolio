export interface EmploymentEntry {
  id: string
  company: string
  role: string
  startYear: string
  endYear: string | 'Present'
  description: string
  highlights?: string[]
}

export const employment: EmploymentEntry[] = [
  {
    id: 'epco',
    company: 'EP+Co',
    role: 'Software Engineer',
    startYear: '2025',
    endYear: 'Present',
    description:
      'Joined an understaffed team against an imminent deadline — organized, shipped, and secured a follow-on contract that grew revenue by 13%.',
    highlights: [
      'Architected scalable frontend systems in React, Next.js, and TypeScript for major agency clients',
      'Led technical prototyping for AI, 3D rendering, and interactive media — built reusable patterns to accelerate future campaigns',
      'Integrated third-party APIs and analytics platforms for data-driven campaign performance tracking',
    ],
  },
  {
    id: '1password',
    company: '1Password',
    role: 'Lead Frontend Engineer',
    startYear: '2021',
    endYear: '2025',
    description:
      'Owned frontend systems at a global SaaS company — design systems, i18n infrastructure, and performance across web properties.',
    highlights: [
      'Engineered a Smartling + Contentful CMS integration cutting localization time by ~40% across all i18n markets',
      'Delivered 10+ simultaneous frontend projects in Next.js and TypeScript with zero production incidents',
      'Built reusable component libraries and design system patterns adopted across marketing and product teams',
    ],
  },
  {
    id: 'recess',
    company: 'Recess.tv',
    role: 'Software Engineer',
    startYear: '2019',
    endYear: '2021',
    description:
      'Built real-time collaboration, content recommendations, and in-app gamification features for a consumer fitness platform.',
    highlights: [
      'Drove a 20% increase in user retention through dynamic content and gamification features in Svelte and GraphQL',
      'Built a reusable scheduling tool for gym instructors, significantly reducing schedule management overhead',
    ],
  },
  {
    id: 'veda',
    company: 'Veda Data Solutions',
    role: 'Software Engineer',
    startYear: '2018',
    endYear: '2019',
    description:
      'Delivered visual data analysis tooling for data scientists, with Storybook-driven component development and a 33% performance improvement.',
    highlights: [
      'Built authentication and role-based permissions with AWS Cognito, React Hooks, and TypeScript',
      'Led the full feature lifecycle — concept through production — aligning cross-functional teams on requirements',
    ],
  },
]
