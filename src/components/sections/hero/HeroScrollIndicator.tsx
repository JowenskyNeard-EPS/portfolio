import type { RefObject } from 'react'

import styles from './Hero.module.css'

interface HeroScrollIndicatorProps {
  indicatorRef: RefObject<HTMLDivElement>
}

export const HeroScrollIndicator = ({
  indicatorRef,
}: HeroScrollIndicatorProps) => {
  return (
    <div
      ref={indicatorRef}
      className={styles.scrollIndicator}
      aria-label="Scroll to explore"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 5v14M6 13l6 6 6-6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
