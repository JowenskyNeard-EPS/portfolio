import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'

import { Button } from '@/components/ui/Button'

import { Disclosure } from './Disclosure'
import styles from './Disclosure.stories.module.css'

const meta = {
  title: 'UI/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  args: {
    label: 'Details',
    defaultExpanded: false,
    children: [
      <p key="first">The panel stays in the DOM while it is collapsed.</p>,
      <p key="second">It is hidden from assistive tech and the tab order.</p>,
    ],
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Trigger button text.',
      table: { type: { summary: 'string' } },
    },
    defaultExpanded: {
      control: 'boolean',
      description: 'Initial open state when uncontrolled. Ignored when isExpanded is set.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isExpanded: {
      control: 'boolean',
      description:
        'Controlled open state. Leave unset for uncontrolled. Pair with onToggle in app code.',
      table: { type: { summary: 'boolean' } },
    },
    onToggle: {
      control: false,
      description: 'Called with the next open state when the trigger is pressed.',
      table: { type: { summary: '(isExpanded: boolean) => void' } },
    },
    children: {
      control: false,
      description: 'Panel content. Each direct child is wrapped for stagger.',
      table: { type: { summary: 'ReactNode' } },
    },
  },
  decorators: [
    (Story) => (
      <div className={styles.frame}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: [
          'A button that shows and hides a panel. Use it for secondary detail that most readers can skip.',
          '**Usage.** Pass `label` and children. It is uncontrolled by default (`defaultExpanded` sets the start state). Pass `isExpanded` and `onToggle` to control it. Each direct child is wrapped in a `div` so children can stagger.',
          '**Accessibility.** The trigger is a native `<button>` with `aria-expanded` and `aria-controls`. The panel is always in the DOM, so `aria-controls` never points at nothing. It has `role="region"` and `aria-labelledby` the trigger. When collapsed, `hidden` is applied after the exit animation ends, which removes the panel from the accessibility tree and the tab order. Enter and Space toggle it, and the focus ring uses `--color-focus`.',
          '**Motion.** Framer Motion animates height and opacity at `--duration-fast`, with `--ease-enter` opening and `--ease-exit` closing. Children rise 8px and stagger by 40ms when opening. With reduced motion the panel changes instantly, with no transform.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof Disclosure>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, { updateArgs }) => {
    const handleToggle = (nextIsExpanded: boolean) => {
      if (args.isExpanded !== undefined) {
        updateArgs({ isExpanded: nextIsExpanded })
      }
      args.onToggle?.(nextIsExpanded)
    }

    return (
      <Disclosure
        key={String(args.defaultExpanded)}
        {...args}
        onToggle={handleToggle}
      />
    )
  },
}

export const DefaultExpanded: Story = {
  args: { defaultExpanded: true },
}

const ControlledExample = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <>
      <div className={styles.controls}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded((current) => !current)}
        >
          Toggle from outside
        </Button>
        <span className={styles.status}>
          {isExpanded ? 'expanded' : 'collapsed'}
        </span>
      </div>
      <Disclosure
        label="Details"
        isExpanded={isExpanded}
        onToggle={setIsExpanded}
      >
        <p>The parent owns the state.</p>
      </Disclosure>
    </>
  )
}

export const Controlled: Story = {
  render: () => <ControlledExample />,
}

export const Opened: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: /details/i,
    })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
}
