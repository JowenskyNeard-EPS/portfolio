import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Hero } from './Hero'
import styles from './Hero.stories.module.css'

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  decorators: [
    (Story) => (
      <div className={styles.backdrop}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Hero>

export default meta

type Story = StoryObj<typeof meta>

// no-vrt: on desktop widths the WebGL scene mounts after idle and draws on.
export const Default: Story = {
  tags: ['no-vrt'],
}
