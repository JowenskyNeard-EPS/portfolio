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
    id: 'northline',
    company: 'Northline Systems',
    role: 'Staff Frontend Engineer',
    startYear: '2022',
    endYear: 'Present',
    description:
      'Led the platform shell that unified four product lines into one coherent operating surface for operators.',
    highlights: [
      'Shipped token-driven theming across 40+ surfaces without visual drift',
      'Cut median route transition time by 38% through shared layout primitives',
      'Mentored three senior ICs on motion and performance review standards',
    ],
  },
  {
    id: 'atlas-co',
    company: 'Atlas & Co.',
    role: 'Senior Product Engineer',
    startYear: '2019',
    endYear: '2022',
    description:
      'Owned the real-time logistics dashboard that became the daily command center for a national network.',
    highlights: [
      'Delivered sub-100ms chart updates at 60fps under live WebSocket load',
      'Introduced role-based views that eliminated duplicate workflows for dispatch',
    ],
  },
  {
    id: 'studio-form',
    company: 'Studio Form',
    role: 'Frontend Engineer',
    startYear: '2016',
    endYear: '2019',
    description:
      'Built editorial marketing sites where typography and scroll choreography carried the brand.',
  },
]
