'use client'

import { useRef, type RefObject } from 'react'

import styles from './AboutVisual.module.css'

import { useCursor } from '@/hooks/useCursor'
import { CURSOR_STATES } from '@/lib/cursor'

interface AboutVisualProps {
  visualRef: RefObject<HTMLButtonElement>
}

export const AboutVisual = ({ visualRef }: AboutVisualProps) => {
  const { setState } = useCursor()

  const handlePointerEnter = (): void => {
    setState(CURSOR_STATES.hover)
  }

  const handlePointerLeave = (): void => {
    setState(CURSOR_STATES.default)
  }

  const handleClick = (): void => {
    window.dispatchEvent(new CustomEvent('about:reveal'))
  }

  return (
    <button
      ref={visualRef}
      type="button"
      className={styles.visual}
      aria-hidden="true"
      tabIndex={-1}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      <span className={styles.orb} />
      <span className={styles.orbSecondary} />
    </button>
  )
}
