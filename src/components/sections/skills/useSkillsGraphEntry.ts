'use client'

import { useEffect, useRef, type RefObject } from 'react'
import type { Simulation } from 'd3-force'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import type { GraphNode } from '@/components/sections/skills/skills-graph'

const ENTRY_OFFSET = -100
const EDGE_DELAY_MS = 500
const LABEL_DELAY_MS = 800

interface UseSkillsGraphEntryOptions {
  enabled: boolean
  sectionRef: RefObject<HTMLElement | null>
  simulationRef: RefObject<Simulation<GraphNode, undefined> | null>
  onEntryOffsetChange: (offset: number) => void
  onEdgesVisible: () => void
  onLabelsVisible: () => void
}

export const useSkillsGraphEntry = ({
  enabled,
  sectionRef,
  simulationRef,
  onEntryOffsetChange,
  onEdgesVisible,
  onLabelsVisible,
}: UseSkillsGraphEntryOptions): void => {
  const entryOffsetRef = useRef({ offset: ENTRY_OFFSET })

  useEffect(() => {
    const section = sectionRef.current

    if (!enabled || !section) {
      return undefined
    }

    entryOffsetRef.current.offset = ENTRY_OFFSET
    onEntryOffsetChange(ENTRY_OFFSET)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          simulationRef.current?.alpha(0.8).restart()

          gsap.to(entryOffsetRef.current, {
            offset: 0,
            duration: 1.1,
            ease: 'elastic.out(1, 0.6)',
            onUpdate: () => {
              onEntryOffsetChange(entryOffsetRef.current.offset)
            },
          })

          window.setTimeout(onEdgesVisible, EDGE_DELAY_MS)
          window.setTimeout(onLabelsVisible, LABEL_DELAY_MS)
        },
      })
    }, section)

    return () => {
      ctx.revert()
    }
  }, [
    enabled,
    onEdgesVisible,
    onEntryOffsetChange,
    onLabelsVisible,
    sectionRef,
    simulationRef,
  ])
}
