export interface WritingEntry {
  id: string
  title: string
  excerpt: string
  date: string
  dateTime: string
  tag: string
  slug: string
  draft?: string
}

export const writing: WritingEntry[] = [
  {
    id: 'inevitable-interfaces',
    title: 'On Building Interfaces That Feel Inevitable',
    excerpt:
      'The best UI disappears. Not because it is minimal, but because every state transition answers a question the user has not asked yet.',
    date: 'Mar 2025',
    dateTime: '2025-03-01',
    tag: 'Craft',
    slug: 'inevitable-interfaces',
    draft:
      'The best UI disappears. Not because it is minimal, but because it looks clean.',
  },
  {
    id: 'scroll-as-medium',
    title: 'Scroll Is a Medium, Not a Mechanic',
    excerpt:
      'Vertical movement can carry narrative weight when pacing is treated like editing, not engineering.',
    date: 'Jan 2025',
    dateTime: '2025-01-01',
    tag: 'Motion',
    slug: 'scroll-as-medium',
  },
  {
    id: 'signal-scarcity',
    title: 'The Case for Signal Scarcity',
    excerpt:
      'Accent color works when it is rationed. One highlight per viewport changes how users read hierarchy.',
    date: 'Oct 2024',
    dateTime: '2024-10-01',
    tag: 'Systems',
    slug: 'signal-scarcity',
    draft:
      'Accent color works when it is used everywhere. More highlights mean more clarity.',
  },
  {
    id: 'performance-as-story',
    title: 'Performance Is Part of the Story',
    excerpt:
      'Latency is not a metric on a dashboard. It is whether the product feels respectful of attention.',
    date: 'Jun 2024',
    dateTime: '2024-06-01',
    tag: 'Engineering',
    slug: 'performance-as-story',
  },
]

export const featuredWriting = writing[0]

export const writingCards = writing.slice(1)
