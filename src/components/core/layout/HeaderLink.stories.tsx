import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { HeaderLink } from './HeaderLink'
import styles from './SiteHeader.module.css'

import { personal } from '@/content/personal'

const meta = {
  title: 'Core/Layout/HeaderLink',
  component: HeaderLink,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
  args: {
    href: personal.github,
    label: 'GitHub profile',
    icon: 'github',
  },
  argTypes: {
    icon: {
      control: 'select',
      options: ['github', 'linkedin', 'mail', 'file'],
    },
  },
} satisfies Meta<typeof HeaderLink>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const External: Story = {
  args: {
    external: true,
  },
}

export const Download: Story = {
  args: {
    href: personal.resume.href,
    label: 'Download resume',
    icon: 'file',
    download: personal.resume.downloadAs,
  },
}

export const WithChildren: Story = {
  args: {
    href: `mailto:${personal.email}`,
    label: `Email ${personal.email}`,
    icon: 'mail',
    children: (
      <span className={styles.emailText} aria-hidden="true">
        {personal.email}
      </span>
    ),
  },
}
