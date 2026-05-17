'use client'

import styles from './AboutText.module.css'

import { personal } from '@/content/personal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export const AboutText = () => {
  const { prefersReducedMotion } = useReducedMotion()

  const fragments = personal.about.fragments.map((fragment) =>
    fragment.replace('[Company]', personal.about.company),
  )

  return (
    <div className={styles.fragments}>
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
