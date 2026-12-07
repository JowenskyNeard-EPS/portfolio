import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Link } from './Link'
import styles from './Link.stories.module.css'

const meta = {
  title: 'UI/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    href: '/work',
    children: 'Selected work',
  },
  argTypes: {
    href: {
      control: 'text',
      description:
        'Destination. Internal paths use next/link. http(s) and // open in a new tab.',
      table: { type: { summary: 'string' } },
    },
    children: {
      control: 'text',
      description: 'Visible link text. Name the destination, not "click here".',
      table: { type: { summary: 'ReactNode' } },
    },
    className: {
      control: false,
      description: 'Optional class merged onto the link.',
      table: { type: { summary: 'string' } },
    },
  },
  parameters: {
    controls: {
      include: ['href', 'children', 'className'],
    },
    docs: {
      description: {
        component: [
          'A text link. Internal hrefs render `next/link`. Hrefs that start with `http://`, `https://` or `//` render a plain `<a>` that opens in a new tab with `rel="noopener noreferrer"`.',
          '**Usage.** Pass the destination as `href` and let the component pick the element. Do not set `target` or `rel` yourself. Write link text that names the destination, not "click here".',
          '**Accessibility.** External links add a visually hidden "(opens in a new tab)" and a small arrow marked `aria-hidden`, so the accessible name is the visible text plus that notice. The link is underlined at rest, so it does not rely on color. Inline links follow the line height of the text around them. The focus ring uses `--color-focus`.',
          '**Motion.** Color and underline color change over `--duration-micro`. There is no transform. With reduced motion the change is instant.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof Link>

export default meta

type Story = StoryObj<typeof meta>

export const Internal: Story = {}

export const External: Story = {
  args: {
    href: 'https://github.com/jowenskyneard-eps',
    children: 'GitHub',
  },
}

export const InText: Story = {
  render: () => (
    <p className={styles.paragraph}>
      The source for this site is on{' '}
      <Link href="https://github.com/jowenskyneard-eps">GitHub</Link>. Read the{' '}
      <Link href="/work">selected work</Link> first if you are short on time.
    </p>
  ),
}
