import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { TokenGallery } from './tokens/TokenGallery'

const meta = {
  title: 'Design System/Tokens',
  component: TokenGallery,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TokenGallery>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {}
