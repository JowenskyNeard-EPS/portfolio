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
      'Joined an understaffed team against an imminent deadline — organized, shipped, and contributed to a follow-on contract that grew revenue by 13%.',
    highlights: [
      'Architect and ship React, TypeScript, and Vite applications, integrating with a C# backend team',
      'Built the Terraform AWS infrastructure for a document extraction pipeline, migrating it from EKS Fargate to ECS Fargate',
      'Led adoption of agentic AI development — plan, implement, validate standards and shared Cursor and Claude rules files',
      'Mentor a junior engineer through code reviews and pairing',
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
      'Engineered an AI-powered Smartling + Contentful integration cutting localization time by ~40% across all i18n markets',
      'Delivered 10+ simultaneous frontend projects in Next.js and TypeScript with no major production incidents',
      'Built reusable component libraries and design system patterns adopted across marketing and product teams',
      'Built Datadog dashboards, alerting, and tracing for frontend observability',
    ],
  },
  {
    id: 'recess',
    company: 'Recess',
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
    company: 'VEDA Data Solutions',
    role: 'Software Engineer',
    startYear: '2018',
    endYear: '2019',
    description:
      'Delivered data analysis tooling for data scientists, with Storybook-driven component development and a 33% performance improvement.',
    highlights: [
      'Implemented role-based access control with AWS Cognito under HIPAA',
      'Established testing standards with Jest and Cypress end-to-end tests covering critical user flows',
    ],
  },
]
