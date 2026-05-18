'use client'

import { useMemo, useRef } from 'react'

import styles from './LogoMark.module.css'

import { BrandMark } from '@/components/core/layout/BrandMark'
import { personal } from '@/content/personal'
import { useLogoHold } from '@/components/core/easter-eggs/useLogoHold'
import { Z } from '@/lib/zIndex'

export const LogoMark = () => {
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([])
  const letters = useMemo(() => personal.initials.split(''), [])

  const { onPointerDown, onPointerUp, onPointerLeave } = useLogoHold({
    lettersRef,
  })

  return (
    <a
      href="/"
      className={styles.mark}
      style={{ zIndex: Z.overlay }}
      aria-label="Home"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerLeave}
    >
      <BrandMark className={styles.markSvg} />
      <span className={styles.letters} aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            ref={(element) => {
              if (element) {
                lettersRef.current[index] = element
              }
            }}
            className={styles.letter}
          >
            {letter}
          </span>
        ))}
      </span>
    </a>
  )
}
