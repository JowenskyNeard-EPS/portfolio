'use client'

import { useEffect, useRef } from 'react'

import styles from './Hero.module.css'

import { useReducedMotion } from '@/hooks/useReducedMotion'

export const HeroBackground = () => {
  const wrapRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const wrap = wrapRef.current

    if (!wrap || prefersReducedMotion) {
      return undefined
    }

    wrap.style.setProperty('--mouse-x', '-20%')
    wrap.style.setProperty('--mouse-y', '-20%')

    const handlePointerMove = (event: PointerEvent): void => {
      const x = (event.clientX / window.innerWidth) * 100
      const y = (event.clientY / window.innerHeight) * 100
      wrap.style.setProperty('--mouse-x', `${x}%`)
      wrap.style.setProperty('--mouse-y', `${y}%`)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [prefersReducedMotion])

  return (
    <div ref={wrapRef} className={styles.backgroundWrap} aria-hidden="true">
      <div className={styles.background} />
    </div>
  )
}
