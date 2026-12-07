import type { ComponentProps, CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { DrawOnSvg } from './DrawOnSvg'
import styles from './DrawOnSvg.stories.module.css'

const VIEW_BOX = '0 0 240 120'
const BANK_PATH = 'M0 96 C40 88 70 100 110 92 S190 84 240 94'
const RIPPLE_PATH = 'M70 108 C90 103 150 103 170 108'
const LIMB_PATH = 'M30 96 C34 60 60 40 100 30 C130 22 160 26 190 40'

const SECOND_PATH_STYLE = { '--draw-index': 1 } as CSSProperties
const THIRD_PATH_STYLE = { '--draw-index': 2 } as CSSProperties

const SampleArt = (args: ComponentProps<typeof DrawOnSvg>) => (
  <div className={styles.frame}>
    <DrawOnSvg {...args}>
      <path d={BANK_PATH} pathLength="1" />
      <path d={LIMB_PATH} pathLength="1" style={SECOND_PATH_STYLE} />
      <path d={RIPPLE_PATH} pathLength="1" style={THIRD_PATH_STYLE} />
    </DrawOnSvg>
  </div>
)

const meta = {
  title: 'UI/DrawOnSvg',
  component: DrawOnSvg,
  tags: ['autodocs'],
  args: {
    viewBox: VIEW_BOX,
    isFaint: false,
    children: null,
  },
  argTypes: {
    viewBox: {
      control: 'text',
      description: 'SVG viewBox string.',
      table: { type: { summary: 'string' } },
    },
    isFaint: {
      control: 'boolean',
      description: 'Uses the faint motif stroke token.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    preserveAspectRatio: {
      control: 'text',
      description:
        'SVG preserveAspectRatio. Pass "none" to stretch; omit for default aspect handling.',
      table: { type: { summary: 'string' } },
    },
    className: {
      control: false,
      description: 'Optional class merged onto the svg.',
      table: { type: { summary: 'string' } },
    },
    children: {
      control: false,
      description: 'SVG path children. Use pathLength="1" for draw-on.',
      table: { type: { summary: 'ReactNode' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Decorative SVG wrapper. Paths use pathLength="1" and are drawn by default, so no-JS, server render and reduced motion show finished art. The first observer callback decides: intersecting, visible in the bottom margin strip, or already above the viewport stays drawn (no flash); only art entirely below the viewport arms at offset 1 and draws once on entry, staggered by --draw-index. Pass preserveAspectRatio="none" to stretch the art to its box. Stretched art drops vector-effect non-scaling-stroke, because Chrome ignores pathLength dashing when that effect is combined with non-uniform scaling; keep the box height equal to the viewBox height so horizontal strokes stay 1px. When omitted, the svg keeps its default aspect handling and non-scaling-stroke. Enable "Emulate CSS prefers-reduced-motion: reduce" in the browser to confirm the art is drawn with no transition.',
      },
    },
  },
} satisfies Meta<typeof DrawOnSvg>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: SampleArt,
}

export const Faint: Story = {
  args: { isFaint: true },
  render: SampleArt,
}

export const Stretched: Story = {
  args: { preserveAspectRatio: 'none', viewBox: '0 0 600 8' },
  render: (args) => (
    <div className={styles.stretchFrame}>
      <DrawOnSvg {...args}>
        <path d="M0 8 600 8" pathLength="1" />
      </DrawOnSvg>
    </div>
  ),
}

export const BelowTheFold: Story = {
  decorators: [
    (Story) => (
      <>
        <div className={styles.spacer}>Scroll down. The art draws once.</div>
        <Story />
        <div className={styles.spacer} />
      </>
    ),
  ],
  render: SampleArt,
}
