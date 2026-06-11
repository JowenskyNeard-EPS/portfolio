'use client'

import styles from './AboutText.module.css'

import { personal } from '@/content/personal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface AboutTextProps {
  variant?: 'pinned' | 'stacked'
}

export const AboutText = ({ variant = 'stacked' }: AboutTextProps) => {
  const { prefersReducedMotion } = useReducedMotion()

  const fragments = personal.about.fragments
  const isPinned = variant === 'pinned' && !prefersReducedMotion

  const fragmentsClassName = [
    styles.fragments,
    isPinned ? styles.pinned : styles.stacked,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={fragmentsClassName}>
      {fragments.map((fragment) => (
        <div key={fragment} className={styles.mask}>
          <p
            data-fragment-inner=""
            className={styles.fragment}
            style={
              prefersReducedMotion
                ? { transform: 'translate3d(0, 0, 0)' }
                : undefined
            }
          >
            {fragment}
          </p>
        </div>
      ))}
    </div>
  )
}
