import styles from './SkillNode.module.css'

import type { Skill } from '@/content/skills'
import { getNodeLabelY } from '@/components/sections/skills/skills-graph'

interface SkillNodeProps {
  skill: Skill
  radius: number
  hovered: boolean
  showLabel: boolean
  signal?: boolean
}

export const SkillNode = ({
  skill,
  radius,
  hovered,
  showLabel,
  signal = false,
}: SkillNodeProps) => {
  const isSignal = signal || skill.mastery >= 5

  const circleClassName = [
    styles.circle,
    isSignal ? styles.signal : '',
    hovered ? styles.hovered : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <g transform={hovered ? 'scale(1.2)' : undefined}>
        <circle className={circleClassName} r={radius} />
      </g>
      {showLabel ? (
        <text className={styles.label} y={getNodeLabelY(radius)}>
          {skill.name}
        </text>
      ) : null}
    </>
  )
}
