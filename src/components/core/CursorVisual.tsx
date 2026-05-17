import type { MutableRefObject } from 'react'

import styles from './Cursor.module.css'

import { HERO_TRAIL_COUNT, PROJECT_CURSOR_LABEL, type CursorState } from '@/lib/cursor'

interface CursorVisualProps {
  state: CursorState
  trailRefs: MutableRefObject<(HTMLSpanElement | null)[]>
}

export const CursorVisual = ({ state, trailRefs }: CursorVisualProps) => {
  switch (state) {
    case 'hover':
      return <span className={`${styles.inner} ${styles.hover}`} />
    case 'project':
      return (
        <span className={`${styles.inner} ${styles.project}`}>
          {PROJECT_CURSOR_LABEL}
        </span>
      )
    case 'hero':
      return (
        <>
          {Array.from({ length: HERO_TRAIL_COUNT }, (_, index) => (
            <span
              key={`hero-trail-${index}`}
              ref={(element) => {
                trailRefs.current[index] = element
              }}
              className={styles.heroTrail}
            />
          ))}
          <span className={`${styles.inner} ${styles.heroLead}`} />
        </>
      )
    case 'contact':
      return <span className={`${styles.inner} ${styles.contact}`} />
    case 'text':
      return <span className={`${styles.inner} ${styles.text}`} />
    case 'default':
    default:
      return <span className={`${styles.inner} ${styles.default}`} />
  }
}
