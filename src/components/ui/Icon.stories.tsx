import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Icon } from './Icon'

const meta = {
  title: 'UI/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: {
    name: 'github',
  },
  argTypes: {
    name: {
      control: 'select',
      options: ['github', 'linkedin', 'mail', 'file', 'arrow-up-right'],
      description: 'Outline icon to render. Always aria-hidden.',
      table: {
        type: {
          summary: "'github' | 'linkedin' | 'mail' | 'file' | 'arrow-up-right'",
        },
      },
    },
    className: {
      control: false,
      description: 'Optional class merged onto the svg.',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const GitHub: Story = {
  name: 'GitHub',
  args: { name: 'github' },
}

export const LinkedIn: Story = {
  name: 'LinkedIn',
  args: { name: 'linkedin' },
}

export const Mail: Story = {
  args: { name: 'mail' },
}

export const File: Story = {
  args: { name: 'file' },
}

export const ArrowUpRight: Story = {
  name: 'Arrow up right',
  args: { name: 'arrow-up-right' },
}
