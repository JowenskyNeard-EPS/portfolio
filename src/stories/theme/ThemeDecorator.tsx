import type { Decorator } from '@storybook/nextjs-vite'

import { ThemeFrame } from './ThemeFrame'
import { resolveTheme, THEME_GLOBAL_NAME } from './themes'

export const withTheme: Decorator = (Story, context) => (
  <ThemeFrame theme={resolveTheme(context.globals[THEME_GLOBAL_NAME])}>
    <Story />
  </ThemeFrame>
)
