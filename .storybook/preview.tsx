import type { Decorator, Preview } from '@storybook/nextjs-vite'

import { fontVariables } from '../src/lib/fonts'

import '../src/app/globals.css'

const withFonts: Decorator = (Story) => (
  <div className={`${fontVariables} type-body`}>
    <Story />
  </div>
)

const preview: Preview = {
  decorators: [withFonts],
  initialGlobals: {
    backgrounds: { value: 'void' },
  },
  parameters: {
    backgrounds: {
      options: {
        void: { name: 'void', value: 'var(--color-void)' },
        ink: { name: 'ink', value: 'var(--color-ink)' },
        paper: { name: 'paper', value: 'var(--color-paper)' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
