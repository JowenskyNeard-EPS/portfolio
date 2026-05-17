import type { ReactNode } from 'react'

import styles from './Label.module.css'

interface LabelProps {
  children: ReactNode
  className?: string
}

export const Label = ({ children, className }: LabelProps) => {
  const classes = className ? `${styles.label} ${className}` : styles.label

  return <span className={classes}>{children}</span>
}
