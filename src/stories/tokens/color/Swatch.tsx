import type { CSSProperties } from 'react'

import styles from './ColorDocs.module.css'

interface SwatchProps {
  color: string
}

export const Swatch = ({ color }: SwatchProps) => (
  <span
    className={styles.swatch}
    style={{ '--swatch': color } as CSSProperties}
    aria-hidden="true"
  />
)
