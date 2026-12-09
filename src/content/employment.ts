export interface EmploymentEntry {
  id: string
  company: string
  role: string
  startYear: string
  endYear: string | 'Present'
  highlights: string[]
  stack: string[]
  superlative: string
  moonPhase: number
  isCurrent?: boolean
}

/** Oldest to newest. Consumers must not assume newest-first. */
export const employment: EmploymentEntry[] = [
  {
    id: 'veda',
    company: 'VEDA Data Solutions',
    role: 'Software Engineer',
    startYear: '2018',
    endYear: '2019',
    highlights: [
      'Built an analytical dashboard with a remote data science team in React and Storybook',
      "Set the team's testing standards with Jest unit and Cypress end-to-end tests",
      'Optimized the internal platform with Next.js, TypeScript and AWS for a 33% performance boost',
      'Implemented role-based access control with AWS Cognito under HIPAA',
    ],
    stack: ['React', 'Storybook', 'Jest', 'Cypress', 'Next.js', 'TypeScript', 'AWS Cognito'],
    superlative: 'Most likely to write the test first.',
    moonPhase: 0.12,
  },
  {
    id: 'recess',
    company: 'Recess',
    role: 'Software Engineer',
    startYear: '2019',
    endYear: '2021',
    highlights: [
      'Built real-time collaboration features and fixed a WebSocket read-state race condition',
      'Built a reusable scheduling tool for gym instructors on GraphQL APIs via Hasura',
      'Shipped content recommendations and gamification, driving a 20% increase in retention',
      'Built a fully responsive UI component system in Svelte and CSS3',
    ],
    stack: ['Svelte', 'TypeScript', 'GraphQL', 'WebSockets', 'Hasura', 'Postgres', 'CSS3'],
    superlative: 'Made people want to open the app.',
    moonPhase: 0.32,
  },
  {
    id: '1password',
    company: '1Password',
    role: 'Lead Frontend Engineer',
    startYear: '2021',
    endYear: '2025',
    highlights: [
      'Built component libraries and design system patterns adopted across marketing and product',
      'Enforced WCAG 2.1 AA accessibility across all user-facing surfaces',
      'Improved page load metrics by refining Webpack configurations',
      'Owned 10+ simultaneous Next.js projects with no major production incidents',
      'Cut localization time ~40% with an AI-powered Smartling and Contentful integration',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Webpack',
      'Contentful',
      'Smartling',
      'Datadog',
    ],
    superlative: 'Most likely to have a token for that.',
    moonPhase: 0.6,
  },
  {
    id: 'epco',
    company: 'EP+Co',
    role: 'Software Engineer',
    startYear: '2025',
    endYear: 'Present',
    highlights: [
      'Architect and ship single-page applications in React, TypeScript and Vite',
      'Integrate against C# backend APIs and run sprint planning',
      'Migrated a document extraction pipeline from EKS Fargate to ECS Fargate with Terraform',
      'Delivered on time with an understaffed team, contributing to a contract that grew revenue 13%',
      'Led agentic AI adoption with PIV standards and shared Cursor and Claude rules files',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Terraform',
      'ECS Fargate',
      'EKS',
      'Lambda',
      'Step Functions',
      'IAM',
      'Cursor',
      'Claude',
    ],
    superlative: 'Still shipping.',
    moonPhase: 0.92,
    isCurrent: true,
  },
]
