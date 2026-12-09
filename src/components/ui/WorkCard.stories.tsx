import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { WorkCard } from './WorkCard'
import styles from './WorkCard.stories.module.css'

const WORK_CARD_FIXTURE = {
  title: 'Design system',
  summary:
    'OKLCH tokens that generate dark and light themes, with contrast, screenshot and accessibility checks in CI.',
  metrics: [
    { label: 'Design tokens', value: '87' },
    { label: 'UI components', value: '17' },
    { label: 'Storybook stories', value: '40' },
  ],
  href: '/work/design-system',
}

const meta = {
  title: 'UI/WorkCard',
  component: WorkCard,
  tags: ['autodocs'],
  args: WORK_CARD_FIXTURE,
  argTypes: {
    title: {
      control: 'text',
      description: 'Project title. Rendered as an h3.',
      table: { type: { summary: 'string' } },
    },
    summary: {
      control: 'text',
      description: 'One-line summary.',
      table: { type: { summary: 'string' } },
    },
    metrics: {
      control: 'object',
      description: 'Measured metrics. The card shows the first three.',
      table: { type: { summary: '{ label: string; value: string }[]' } },
    },
    href: {
      control: 'text',
      description: 'Detail route for the project.',
      table: { type: { summary: 'string' } },
    },
  },
  decorators: [
    (Story) => (
      <div className={styles.frame}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: [
          'A project card for the Work section. The whole card is one link to the project detail route.',
          '**Accessibility.** The card is a single link well over 44px high. The title is an h3 under the section h2. Metrics are a description list, label then value in the DOM, value shown first visually. The focus ring uses `--color-focus` with a 2px offset.',
          '**Motion.** Hover changes the border to `--color-accent` over `--duration-micro`. No transition with reduced motion.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof WorkCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LongTitle: Story = {
  args: {
    title:
      'Design system: OKLCH tokens, generated dark and light themes, and contrast, screenshot and accessibility checks in CI',
  },
}
