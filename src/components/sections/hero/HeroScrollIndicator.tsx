import type { RefObject } from 'react'

import styles from './Hero.module.css'

interface HeroScrollIndicatorProps {
  indicatorRef: RefObject<HTMLDivElement>
}

export const HeroScrollIndicator = ({
  indicatorRef,
}: HeroScrollIndicatorProps) => {
  return (
    <div ref={indicatorRef} className={styles.scrollIndicator} aria-hidden="true">
      scroll
    </div>
  )
}
