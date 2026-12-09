'use client'

import { useEffect, type RefObject } from 'react'

import {
  collectGraphElements,
  writePositions,
} from '@/lib/skillsGraph/skillsGraphDom'
import { createFrameLoop } from '@/lib/skillsGraph/skillsGraphFrameLoop'
import { bindSkillsGraphPointer } from '@/lib/skillsGraph/skillsGraphPointer'
import { createSkillsSimulation } from '@/lib/skillsGraph/skillsGraphSimulation'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

const START_ALPHA = 0.05

/**
 * Runs d3-force from the settled layout and writes positions straight to the
 * server-rendered SVG each frame. No React state per tick.
 */
export const useSkillsGraphSimulation = (
  containerRef: RefObject<HTMLDivElement | null>,
  layout: SkillsGraphLayout,
  dimmedClassName: string,
): void => {
  useEffect(() => {
    const container = containerRef.current
    const elements = container ? collectGraphElements(container, layout) : null
    if (!container || !elements) {
      return undefined
    }

    const { simulation, nodes } = createSkillsSimulation(layout)
    const loop = createFrameLoop(simulation, () =>
      writePositions(elements, nodes, layout.links),
    )
    const unbindPointer = bindSkillsGraphPointer(nodes, {
      elements,
      layout,
      simulation,
      dimmedClassName,
      onReheat: loop.start,
    })
    const observer = new IntersectionObserver((entries) => {
      loop.setVisible(entries.some((entry) => entry.isIntersecting))
    })

    observer.observe(container)
    container.dataset.live = 'true'
    simulation.alpha(START_ALPHA)
    loop.start()

    return () => {
      observer.disconnect()
      unbindPointer()
      loop.stop()
      delete container.dataset.live
      writePositions(elements, layout.nodes, layout.links)
    }
  }, [containerRef, layout, dimmedClassName])
}
