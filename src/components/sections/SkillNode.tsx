import styles from './SkillNode.module.css'

import type { Skill } from '@/content/skills'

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
  const circleClassName = [
    styles.circle,
    signal || skill.mastery >= 5 ? styles.signal : '',
    hovered ? styles.hovered : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <circle className={circleClassName} r={radius} />
      {showLabel ? (
        <text className={styles.label} y={4}>
          {skill.name}
        </text>
      ) : null}
    </>
  )
}
