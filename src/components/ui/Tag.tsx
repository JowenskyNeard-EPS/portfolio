'use client'

import type { ReactNode } from 'react'

import styles from './Tag.module.css'

import { useSound } from '@/hooks/useSound'

interface TagProps {
  children: ReactNode
  className?: string
}

export const Tag = ({ children, className }: TagProps) => {
  const { playSound } = useSound()
  const classes = className ? `${styles.tag} ${className}` : styles.tag

  return (
    <span
      className={classes}
      onMouseEnter={() => {
        playSound('tag:hover')
      }}
    >
      {children}
    </span>
  )
}
