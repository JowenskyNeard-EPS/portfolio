export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'infrastructure'
  | 'design'
  | 'systems'

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  mastery: number
  years: number
  context: string
}

export const skills: Skill[] = [
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    mastery: 5,
    years: 7,
    context: 'Used to ship Atlas Platform and every product surface since',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    mastery: 5,
    years: 6,
    context: 'Strict types across design systems and data-heavy dashboards',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    mastery: 4,
    years: 4,
    context: 'App Router portfolios, marketing sites, and edge-rendered shells',
  },
  {
    id: 'css-architecture',
    name: 'CSS Architecture',
    category: 'frontend',
    mastery: 4,
    years: 8,
    context: 'Token-driven CSS Modules for multi-brand design systems',
  },
  {
    id: 'motion-ui',
    name: 'Motion UI',
    category: 'frontend',
    mastery: 4,
    years: 5,
    context: 'GSAP scroll choreography and interaction timing on this site',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    mastery: 4,
    years: 6,
    context: 'API layers and build tooling for full-stack product teams',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'backend',
    mastery: 3,
    years: 4,
    context: 'Relational modeling for operational dashboards and billing',
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    category: 'backend',
    mastery: 3,
    years: 3,
    context: 'Federated schemas for client teams consuming shared domains',
  },
  {
    id: 'api-design',
    name: 'API Design',
    category: 'backend',
    mastery: 4,
    years: 5,
    context: 'Versioned contracts that stay stable as UI iterations move fast',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'infrastructure',
    mastery: 3,
    years: 4,
    context: 'Deploy pipelines and observability for customer-facing apps',
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'infrastructure',
    mastery: 4,
    years: 5,
    context: 'GitHub Actions workflows with preview deploys on every PR',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'infrastructure',
    mastery: 3,
    years: 3,
    context: 'Reproducible local stacks matching production service topology',
  },
  {
    id: 'observability',
    name: 'Observability',
    category: 'infrastructure',
    mastery: 3,
    years: 3,
    context: 'Tracing and metrics that explain latency before users feel it',
  },
  {
    id: 'typography',
    name: 'Typography',
    category: 'design',
    mastery: 4,
    years: 7,
    context: 'Editorial rhythm on Studio Archive and marketing surfaces',
  },
  {
    id: 'design-systems',
    name: 'Design Systems',
    category: 'design',
    mastery: 4,
    years: 5,
    context: 'Component libraries that scale across squads without drift',
  },
  {
    id: 'prototyping',
    name: 'Prototyping',
    category: 'design',
    mastery: 3,
    years: 4,
    context: 'High-fidelity flows to validate motion before engineering commits',
  },
  {
    id: 'motion-design',
    name: 'Motion Design',
    category: 'design',
    mastery: 4,
    years: 5,
    context: 'Timing curves that make interfaces feel physical, not decorative',
  },
  {
    id: 'distributed-systems',
    name: 'Distributed Systems',
    category: 'systems',
    mastery: 3,
    years: 4,
    context: 'Reasoning about failure domains in real-time logistics products',
  },
  {
    id: 'performance',
    name: 'Performance',
    category: 'systems',
    mastery: 4,
    years: 6,
    context: 'Core Web Vitals budgets enforced from design through deploy',
  },
  {
    id: 'architecture',
    name: 'Architecture',
    category: 'systems',
    mastery: 4,
    years: 6,
    context: 'Frontend platform decisions that survive team and scope growth',
  },
  {
    id: 'technical-writing',
    name: 'Technical Writing',
    category: 'systems',
    mastery: 3,
    years: 4,
    context: 'Docs and RFCs that turn ambiguity into shared mental models',
  },
]
