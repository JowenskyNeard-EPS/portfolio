'use client'

import { useEffect, useRef, type RefObject } from 'react'
import type { Simulation } from 'd3-force'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import type { GraphNode } from '@/components/sections/skills/skills-graph'

const ENTRY_OFFSET = -100
const EDGE_DELAY_MS = 500
const LABEL_DELAY_MS = 800
const ENTRY_FALLBACK_MS = 1200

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
  const hasEnteredRef = useRef(false)
  const onEntryOffsetChangeRef = useRef(onEntryOffsetChange)
  const onEdgesVisibleRef = useRef(onEdgesVisible)
  const onLabelsVisibleRef = useRef(onLabelsVisible)

  useEffect(() => {
    onEntryOffsetChangeRef.current = onEntryOffsetChange
    onEdgesVisibleRef.current = onEdgesVisible
    onLabelsVisibleRef.current = onLabelsVisible
  })

  useEffect(() => {
    const section = sectionRef.current

    if (!enabled || !section) {
      return undefined
    }

    if (hasEnteredRef.current) {
      return undefined
    }

    entryOffsetRef.current.offset = ENTRY_OFFSET
    onEntryOffsetChangeRef.current(ENTRY_OFFSET)

    const runEntry = (): void => {
      if (hasEnteredRef.current) {
        return
      }

      hasEnteredRef.current = true
      simulationRef.current?.alpha(0.8).restart()

      gsap.to(entryOffsetRef.current, {
        offset: 0,
        duration: 1.1,
        ease: 'elastic.out(1, 0.6)',
        onUpdate: () => {
          onEntryOffsetChangeRef.current(entryOffsetRef.current.offset)
        },
      })

      window.setTimeout(() => {
        onEdgesVisibleRef.current()
      }, EDGE_DELAY_MS)
      window.setTimeout(() => {
        onLabelsVisibleRef.current()
      }, LABEL_DELAY_MS)
    }

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        once: true,
        onEnter: runEntry,
      })

      ScrollTrigger.refresh()

      if (trigger.progress > 0) {
        runEntry()
      }
    }, section)

    const entryFallback = window.setTimeout(runEntry, ENTRY_FALLBACK_MS)

    return () => {
      window.clearTimeout(entryFallback)
      ctx.revert()
    }
  }, [enabled, sectionRef, simulationRef])
}
