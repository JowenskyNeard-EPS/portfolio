import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Label } from './Label'

const meta = {
  title: 'UI/Label',
  component: Label,
  tags: ['autodocs'],
  args: {
    children: 'Experience',
  },
  argTypes: {
    as: {
      control: 'inline-radio',
      options: ['span', 'h2'],
    },
  },
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AsHeading: Story = {
  args: {
    as: 'h2',
  },
}
