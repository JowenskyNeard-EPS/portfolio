import type { Decorator, Meta, StoryObj } from '@storybook/nextjs-vite'

import { ReducedMotionContext } from '@/hooks/useReducedMotion'
import { withReducedMotion } from '@/stories/theme/ReducedMotionDecorator'
import type { YearbookSpread } from '@/types/yearbook'

import { Yearbook } from './Yearbook'
import styles from './Yearbook.stories.module.css'

const FIXTURE_SPREADS: YearbookSpread[] = [
  {
    id: 'north-arc',
    chapter: 'CHAPTER 01',
    title: 'North Arc Studio',
    years: '2022 — 2024',
    role: 'Senior Frontend Engineer',
    highlights: [
      'Built the component library and the CI gates around it',
      'Token pipeline with light and dark themes',
      'Storybook-first review for every atom',
      'Keyboard contracts covered in Playwright',
    ],
    superlative: 'Most likely to argue about a 2px outline',
    mark: { text: 'North Arc Studio', moonPhase: 0.2 },
  },
  {
    id: 'harbor-line',
    chapter: 'CHAPTER 02',
    title: 'Harbor Line',
    years: '2020 — 2022',
    role: 'Frontend Engineer',
    highlights: [
      'Shipped dense tools with quiet type and clear focus',
      'Cut first-load JS on the console shell',
      'Replaced modal mazes with disclosures',
      'Documented the reduced-motion path',
    ],
    superlative: 'Quietest pull request titles',
    mark: { text: 'Harbor Line', moonPhase: 0.45 },
  },
  {
    id: 'cedar-press',
    chapter: 'CHAPTER 03',
    title: 'Cedar Press',
    years: '2018 — 2020',
    role: 'UI Engineer',
    highlights: [
      'Paired display serif with mono labels for long reads',
      'Fluid type scale for article pages',
      'Print-safe CSS for archive exports',
    ],
    mark: { text: 'Cedar Press', moonPhase: 0.7 },
  },
  {
    id: 'signal-yard',
    chapter: 'CHAPTER 04',
    title: 'Signal Yard',
    years: '2016 — 2018',
    role: 'Junior Frontend Engineer',
    highlights: [
      'Shipped accessible forms before animation libraries',
      'Form errors tied to visible labels',
      'No custom controls without a native base',
      'Measured before adding a dependency',
    ],
    superlative: 'Still reads the HTML first',
    mark: { text: 'Signal Yard', moonPhase: 0.9, isCurrent: true },
  },
]

const LONG_NAME_SPREADS: YearbookSpread[] = [
  {
    ...FIXTURE_SPREADS[0],
    id: 'veda-long',
    title: 'VEDA Data Solutions',
    mark: { text: 'VEDA Data Solutions', moonPhase: 0.12 },
  },
  ...FIXTURE_SPREADS.slice(1),
]

const meta = {
  title: 'UI/Yearbook',
  component: Yearbook,
  tags: ['autodocs'],
  args: {
    label: 'Experience yearbook',
    spreads: FIXTURE_SPREADS,
    initialIndex: 0,
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Accessible name for the yearbook section.',
      table: { type: { summary: 'string' } },
    },
    initialIndex: {
      control: { type: 'number', min: 0, max: FIXTURE_SPREADS.length - 1 },
      description: 'Spread shown first in book mode. Clamped to the list.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    spreads: {
      control: false,
      description: 'Ordered spreads. Highlights render at most five items.',
      table: { type: { summary: 'YearbookSpread[]' } },
    },
    onIndexChange: {
      control: false,
      description: 'Called with the next index after Previous, Next or arrows.',
      table: { type: { summary: '(index: number) => void' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'An open book of spreads from a measured width of 280px up, phones included, and a stacked list below that and before the first measure. Below 640px viewports the pages use tighter padding and one step smaller body and mono type. Experience mounts it on the site.',
          '**Usage.** Pass `label` and `spreads`. `initialIndex` selects the opening spread. Pair `onIndexChange` when the parent needs the active index. Each spread supplies chapter, title (company), years, role, up to five highlights, optional superlative, and decorative `mark` (company name, moon phase, optional current flag). The company appears visually once, as the left-page mark.',
          '**Layout.** Both pages share one row template (header, title block, body, footer) set as custom properties on the spread, so the chapter line, years, highlights, page number and page counter sit at the same height on every spread. The title block reserves two lines of the role title with the years pinned to its bottom; the footer is reserved even without a superlative. The company mark is top-aligned so its cap height lines up with the first highlight.',
          '**Accessibility.** The root is a `<section>` named by `label`. Each spread is an `<article>` labelled by its heading: the role, with the company as a visually hidden prefix. Previous and Next are native buttons with 44px targets and `disabled` at the ends. ArrowLeft and ArrowRight move the active spread when focus is inside the section. In book mode inactive spreads are `inert`. A polite live region announces “Chapter N of M: title” after each change. The left-page mark is `aria-hidden`. During a page turn, leaf duplicates are `aria-hidden` and `inert`.',
          '**Motion.** In book mode, Framer Motion turns a right-half leaf ~1.5s (ease in-out) around the spine (front = current right page, back = next left page) with face shading and a cast shadow. Controls sit outside the perspective box; the book uses `overflow: clip`. When a page lands, the left-page name writes itself left to right (clip-path, ~700ms per line, lines overlapping). Reduced motion drops 3D, shows the name complete, and fades out then in sequentially so text never overlaps. Stack mode and SSR show a plain list with no flip.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof Yearbook>

export default meta

type Story = StoryObj<typeof meta>

const withFrame: Decorator = (Story) => (
  <div className={styles.frame}>
    <Story />
  </div>
)

export const Default: Story = {
  decorators: [withFrame],
}

export const LastSpread: Story = {
  args: { initialIndex: FIXTURE_SPREADS.length - 1 },
  decorators: [withFrame],
}

export const LongCompanyName: Story = {
  args: { spreads: LONG_NAME_SPREADS },
  decorators: [withFrame],
}

export const Stacked: Story = {
  decorators: [
    (Story) => (
      <div className={styles.narrow}>
        <Story />
      </div>
    ),
  ],
  globals: {
    viewport: { value: 'mobile1', isRotated: false },
  },
}

export const ReducedMotion: Story = {
  decorators: [
    withFrame,
    withReducedMotion,
    (Story) => (
      <ReducedMotionContext.Provider value={{ prefersReducedMotion: true }}>
        <Story />
      </ReducedMotionContext.Provider>
    ),
  ],
}
