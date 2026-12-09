import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { SkillsGraphGate } from '@/components/sections/skills/SkillsGraphGate'
import { skillGroups } from '@/content/skills'
import { settleSkillsGraph } from '@/lib/skillsGraph/settleSkillsGraph'

import { SkillsGraph } from './SkillsGraph'
import styles from './SkillsGraph.module.css'

const layout = settleSkillsGraph(skillGroups)

const meta = {
  title: 'Sections/Skills/SkillsGraph',
  component: SkillsGraph,
  tags: ['autodocs'],
  args: { layout },
  decorators: [
    (Story) => (
      <div className={styles.graph}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SkillsGraph>

export default meta

type Story = StoryObj<typeof meta>

export const Static: Story = {}

/** The live layer moves nodes on load and on pointer input, so its pixels are not repeatable. */
export const Live: Story = {
  tags: ['no-vrt'],
  decorators: [
    (Story) => (
      <SkillsGraphGate layout={layout}>
        <Story />
      </SkillsGraphGate>
    ),
  ],
}
