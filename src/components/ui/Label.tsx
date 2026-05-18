import type { ReactNode } from 'react'

import styles from './Label.module.css'

interface LabelProps {
  children: ReactNode
  className?: string
  as?: 'span' | 'h2'
}

export const Label = ({ children, className, as = 'span' }: LabelProps) => {
  const classes = className ? `${styles.label} ${className}` : styles.label
  const Tag = as

  return <Tag className={classes}>{children}</Tag>
}
