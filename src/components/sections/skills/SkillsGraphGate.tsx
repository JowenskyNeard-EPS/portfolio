'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import dynamic from 'next/dynamic'

import { useDrawOn } from '@/hooks/useDrawOn'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

import styles from './SkillsGraph.module.css'

interface SkillsGraphGateProps {
  layout: SkillsGraphLayout
  children: ReactNode
}

const SkillsGraphLive = dynamic(
  () =>
    import('@/components/sections/skills/SkillsGraphLive').then((mod) => ({
      default: mod.SkillsGraphLive,
    })),
  { ssr: false },
)

const INTERACTIVE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const LOAD_ROOT_MARGIN = '200px'

/** Loads the live layer near the viewport, only for fine hover pointers without reduced motion. */
export const SkillsGraphGate = ({ layout, children }: SkillsGraphGateProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { prefersReducedMotion } = useReducedMotion()
  const [isNearViewport, setIsNearViewport] = useState(false)

  useDrawOn(containerRef)

  useEffect(() => {
    const container = containerRef.current
    if (!container || prefersReducedMotion) {
      return undefined
    }
    if (!window.matchMedia(INTERACTIVE_POINTER_QUERY).matches) {
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return
        }
        setIsNearViewport(true)
        observer.disconnect()
      },
      { rootMargin: LOAD_ROOT_MARGIN },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const shouldRunLive = isNearViewport && !prefersReducedMotion

  return (
    <div ref={containerRef} className={styles.graph}>
      {children}
      {shouldRunLive ? (
        <SkillsGraphLive containerRef={containerRef} layout={layout} />
      ) : null}
    </div>
  )
}
