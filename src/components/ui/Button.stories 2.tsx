import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'

import { Button } from './Button'
import styles from './Button.stories.module.css'

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Send a message',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'outline'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
  parameters: {
    docs: {
      description: {
        component: [
          'An action button. It renders a native `<button>` and defaults `type` to `"button"` so it never submits a form by accident.',
          '**Usage.** Use one `solid` Button per view. The accent color is the page\'s single call to action, and it only works while it is scarce. Every other action is `outline`.',
          '**Accessibility.** Both sizes keep a 44px high target. Text is 12px or larger. Rest, hover, active and disabled text all stay above 4.5:1 in both themes. Hover and active change color and border only, so state never depends on motion. The focus ring uses `--color-focus` with a 2px offset. Disabled uses the native `disabled` attribute, which removes the button from the tab order.',
          '**Motion.** Color and border changes take `--duration-micro`. Pressing scales the button to 0.98. With reduced motion there is no transition and no scale.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className={styles.row}>
      <Button {...args} variant="solid">
        Solid
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
    </div>
  ),
}

export const Sizes: Story = {
  args: { variant: 'outline' },
  render: (args) => (
    <div className={styles.row}>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="sm">
        Small
      </Button>
    </div>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <div className={styles.row}>
      <Button {...args} variant="solid" disabled>
        Solid
      </Button>
      <Button {...args} variant="outline" disabled>
        Outline
      </Button>
    </div>
  ),
}

export const Hover: Story = {
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button')
    await userEvent.hover(button)
    await expect(button).toBeVisible()
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button')
    await userEvent.tab()
    await expect(button).toHaveFocus()
  },
}
