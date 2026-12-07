import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Label } from './Label'

const meta = {
  title: 'UI/Label',
  component: Label,
  tags: ['autodocs'],
  args: {
    children: 'Experience',
    as: 'span',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Label text.',
      table: { type: { summary: 'ReactNode' } },
    },
    as: {
      control: 'radio',
      options: ['span', 'h2'],
      description: 'Element to render. Use h2 when the label is a section heading.',
      table: {
        type: { summary: "'span' | 'h2'" },
        defaultValue: { summary: 'span' },
      },
    },
    className: {
      control: false,
      description: 'Optional class merged onto the label.',
      table: { type: { summary: 'string' } },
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
