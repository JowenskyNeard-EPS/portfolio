import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { resolveTheme, THEME_GLOBAL_NAME } from './theme/themes'
import { TokenGallery } from './tokens/TokenGallery'

const meta = {
  title: 'Design System/Tokens',
  component: TokenGallery,
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
  argTypes: {
    activeTheme: { table: { disable: true } },
  },
} satisfies Meta<typeof TokenGallery>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  args: { activeTheme: 'dark' },
  render: (args, { globals }) => (
    <TokenGallery
      {...args}
      activeTheme={resolveTheme(globals[THEME_GLOBAL_NAME])}
    />
  ),
}
