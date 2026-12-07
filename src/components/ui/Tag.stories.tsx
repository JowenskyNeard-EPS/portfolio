import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Tag } from './Tag'

const meta = {
  title: 'UI/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: {
    children: 'Tag',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Tag label.',
      table: { type: { summary: 'ReactNode' } },
    },
    className: {
      control: false,
      description: 'Optional class merged onto the tag.',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof Tag>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
