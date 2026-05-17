'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import styles from './Reveal.module.css'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/lib/gsap'

interface RevealProps {
  children: ReactNode
  delay?: number
}

export const Reveal = ({ children, delay = 0 }: RevealProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()

  useEffect(() => {
    const wrapper = wrapperRef.current
    const inner = innerRef.current

    if (!wrapper || !inner) {
      return undefined
    }

    if (prefersReducedMotion) {
      gsap.set(inner, { yPercent: 0 })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            once: true,
          },
        },
      )
    }, wrapper)

    return () => {
      ctx.revert()
    }
  }, [delay, prefersReducedMotion])

  return (
    <div ref={wrapperRef} className={styles.mask}>
      <div ref={innerRef} className={styles.inner}>
        {children}
      </div>
    </div>
  )
}
