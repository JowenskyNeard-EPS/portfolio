export interface SkillGroup {
  id: string
  name: string
  items: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Svelte',
      'Redux',
      'React Query',
      'Vite',
    ],
  },
  {
    id: 'styling-accessibility',
    name: 'Styling and accessibility',
    items: [
      'Tailwind CSS',
      'CSS Modules',
      'Semantic HTML',
      'Responsive design',
      'WCAG 2.1 AA',
      'Component libraries and design systems',
      'Figma',
    ],
  },
  {
    id: 'backend-data',
    name: 'Backend and data',
    items: [
      'Node.js',
      'REST APIs',
      'GraphQL',
      'Hasura',
      'PostgreSQL',
      'DynamoDB',
      'Redis',
      'WebSockets',
    ],
  },
  {
    id: 'cloud-infrastructure',
    name: 'Cloud and infrastructure',
    items: [
      'AWS (ECS Fargate, Lambda, Step Functions, S3, Cognito)',
      'Docker',
      'Kubernetes',
      'Terraform',
      'Datadog',
      'CI/CD',
    ],
  },
  {
    id: 'auth-integrations',
    name: 'Auth and integrations',
    items: [
      'OAuth',
      'SAML',
      'SSO',
      'RBAC',
      'Stripe API',
      'Contentful API',
      'Smartling API',
    ],
  },
  {
    id: 'testing-workflow',
    name: 'Testing and workflow',
    items: [
      'Jest',
      'React Testing Library',
      'Cypress',
      'Storybook',
      'Claude Code',
      'Cursor',
      'MCP servers',
    ],
  },
]
