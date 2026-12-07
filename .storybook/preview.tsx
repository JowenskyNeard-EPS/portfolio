import type { Decorator, Preview } from '@storybook/nextjs-vite'

import { fontVariables } from '../src/lib/fonts'
import { withReducedMotion } from '../src/stories/theme/ReducedMotionDecorator'
import { withTheme } from '../src/stories/theme/ThemeDecorator'
import { ThemedDocsContainer } from '../src/stories/theme/ThemedDocsContainer'
import {
  DEFAULT_THEME,
  THEME_GLOBAL_NAME,
  THEME_OPTIONS,
} from '../src/stories/theme/themes'

import '../src/app/globals.css'
import '../src/stories/theme/themePage.css'

const withFonts: Decorator = (Story) => (
  <div className={`${fontVariables} type-body`}>
    <Story />
  </div>
)

const preview: Preview = {
  decorators: [withFonts, withTheme, withReducedMotion],
  globalTypes: {
    [THEME_GLOBAL_NAME]: {
      description: 'Color theme. Sets data-theme on the preview.',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: THEME_OPTIONS.map(({ value, title }) => ({ value, title })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    [THEME_GLOBAL_NAME]: DEFAULT_THEME,
  },
  parameters: {
    backgrounds: { disabled: true },
    docs: { container: ThemedDocsContainer },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
