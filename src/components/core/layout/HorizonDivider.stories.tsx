import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { HorizonDivider } from './HorizonDivider'
import styles from './HorizonDivider.stories.module.css'

const meta = {
  title: 'Core/Layout/HorizonDivider',
  component: HorizonDivider,
  tags: ['autodocs'],
  args: {
    kind: 'bank',
    variant: 0,
  },
  argTypes: {
    kind: {
      control: 'inline-radio',
      options: ['bank', 'waterline'],
    },
    variant: {
      control: 'number',
    },
  },
  decorators: [
    (Story) => (
      <>
        <div className={styles.section}>Previous section</div>
        <Story />
        <div className={styles.section}>Next section</div>
      </>
    ),
  ],
} satisfies Meta<typeof HorizonDivider>

export default meta

type Story = StoryObj<typeof meta>

export const Bank: Story = {}

export const BankVariant: Story = {
  args: { variant: 1 },
}

export const Waterline: Story = {
  args: { kind: 'waterline' },
}
