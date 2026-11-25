import type { ReactNode } from 'react'

import styles from './Tag.module.css'

interface TagProps {
  children: ReactNode
  className?: string
}

export const Tag = ({ children, className }: TagProps) => {
  const classes = className ? `${styles.tag} ${className}` : styles.tag

  return <span className={classes}>{children}</span>
}
