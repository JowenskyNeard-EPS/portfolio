import type { ReactNode } from 'react'

import type { Decorator, Meta, StoryObj } from '@storybook/nextjs-vite'

import { ReducedMotionContext } from '@/hooks/useReducedMotion'
import { withReducedMotion } from '@/stories/theme/ReducedMotionDecorator'
import type { YearbookSpread } from '@/types/yearbook'

import { Yearbook } from './Yearbook'
import styles from './Yearbook.stories.module.css'

const LineArt = ({ paths }: { paths: string[] }): ReactNode => (
  <svg
    className={styles.art}
    viewBox="0 0 160 120"
    aria-hidden="true"
    focusable="false"
  >
    {paths.map((path) => (
      <path key={path} d={path} />
    ))}
  </svg>
)

const FIXTURE_SPREADS: YearbookSpread[] = [
  {
    id: 'north-arc',
    chapter: 'CHAPTER 01 · NORTH ARC STUDIO',
    title: 'Design systems that ship',
    years: '2022 — 2024',
    role: 'Senior Frontend Engineer',
    summary:
      'Built the component library and the CI gates that keep tokens, contrast and motion honest.',
    highlights: [
      'Token pipeline with light and dark themes',
      'Storybook-first review for every atom',
      'Keyboard contracts covered in Playwright',
    ],
    superlative: 'Most likely to argue about a 2px outline',
    art: (
      <LineArt
        paths={['M20 90 C50 40 110 40 140 90', 'M40 70 L80 30 L120 70']}
      />
    ),
  },
  {
    id: 'harbor-line',
    chapter: 'CHAPTER 02 · HARBOR LINE',
    title: 'Readable product surfaces',
    years: '2020 — 2022',
    role: 'Frontend Engineer',
    summary:
      'Shipped dense tools with quiet type, clear focus and no motion that hid content.',
    highlights: [
      'Cut first-load JS on the console shell',
      'Replaced modal mazes with disclosures',
      'Documented the reduced-motion path',
    ],
    superlative: 'Quietest pull request titles',
    art: (
      <LineArt
        paths={['M16 96 H144', 'M28 96 V48 H60 V96', 'M76 96 V36 H116 V96']}
      />
    ),
  },
  {
    id: 'cedar-press',
    chapter: 'CHAPTER 03 · CEDAR PRESS',
    title: 'Editorial interfaces',
    years: '2018 — 2020',
    role: 'UI Engineer',
    summary:
      'Paired display serif with mono labels for long-form reading surfaces.',
    highlights: [
      'Fluid type scale for article pages',
      'Print-safe CSS for archive exports',
    ],
    art: (
      <LineArt paths={['M30 30 H130 V90 H30 Z', 'M46 48 H114', 'M46 64 H96']} />
    ),
  },
  {
    id: 'signal-yard',
    chapter: 'CHAPTER 04 · SIGNAL YARD',
    title: 'The first production UI',
    years: '2016 — 2018',
    role: 'Junior Frontend Engineer',
    summary:
      'Learned to ship accessible forms before chasing animation libraries.',
    highlights: [
      'Form errors tied to visible labels',
      'No custom controls without a native base',
      'Measured before adding a dependency',
    ],
    superlative: 'Still reads the HTML first',
    art: (
      <LineArt
        paths={['M80 20 L140 100 H20 Z', 'M80 48 L110 92 H50 Z']}
      />
    ),
  },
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
      description: 'Ordered spreads. Highlights render at most three items.',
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
          'An open book of spreads on wide viewports, and a stacked list below 992px. Built for Storybook first; the site does not import it yet.',
          '**Usage.** Pass `label` and `spreads`. `initialIndex` selects the opening spread. Pair `onIndexChange` when the parent needs the active index. Each spread supplies chapter, title, years, role, summary, up to three highlights, optional superlative, and decorative `art`.',
          '**Accessibility.** The root is a `<section>` named by `label`. Each spread is an `<article>` labelled by its title. Previous and Next are native buttons with 44px targets and `disabled` at the ends. ArrowLeft and ArrowRight move the active spread when focus is inside the section. In book mode inactive spreads are `inert`. A polite live region announces “Chapter N of M: title” after each change. Art is `aria-hidden`.',
          '**Motion.** From 992px up, Framer Motion turns a leaf with `rotateY` around the spine and fades a shade overlay at `--duration-fast`, using `--ease-enter` and `--ease-exit`. Below 992px and on the server, spreads stack with no flip and no `inert`. Reduced motion drops all transforms and cross-fades opacity only.',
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
