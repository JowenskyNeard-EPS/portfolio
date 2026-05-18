import type { MutableRefObject } from 'react'

import styles from './Cursor.module.css'

import { IDLE_TRAIL_COUNT } from '@/lib/cursor'

interface CursorIdleTrailProps {
  trailRefs: MutableRefObject<(HTMLSpanElement | null)[]>
}

export const CursorIdleTrail = ({ trailRefs }: CursorIdleTrailProps) => (
  <>
    {Array.from({ length: IDLE_TRAIL_COUNT }, (_, index) => (
      <span
        key={`idle-trail-${index}`}
        ref={(element) => {
          trailRefs.current[index] = element
        }}
        className={styles.idleTrail}
        aria-hidden="true"
      />
    ))}
  </>
)
