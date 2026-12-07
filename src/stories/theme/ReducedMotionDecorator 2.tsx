import type { Decorator } from '@storybook/nextjs-vite'

import { ReducedMotionProvider } from '@/components/core/ReducedMotionProvider'

export const withReducedMotion: Decorator = (Story) => (
  <ReducedMotionProvider>
    <Story />
  </ReducedMotionProvider>
)
