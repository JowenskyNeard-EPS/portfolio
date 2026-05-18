'use client'

import type { PointerEvent as ReactPointerEvent } from 'react'

import styles from './SkillsGraph.module.css'

import { SkillNode } from '@/components/sections/skills/SkillNode'
import type { HiddenSkillNode } from '@/components/sections/skills/useSkillsHiddenNode'
import { getNodeRadius } from '@/components/sections/skills/skills-graph'

interface SkillsHiddenNodeProps {
  node: HiddenSkillNode
  entryOffset: number
  registerRef: (element: SVGGElement | null) => void
  onPointerMove: (x: number, y: number) => void
  onEnter: () => void
  onLeave: () => void
}

export const SkillsHiddenNodeView = ({
  node,
  entryOffset,
  registerRef,
  onPointerMove,
  onEnter,
  onLeave,
}: SkillsHiddenNodeProps) => {
  const radius = getNodeRadius(node.mastery)

  const handlePointerDown = (event: ReactPointerEvent<SVGGElement>): void => {
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: ReactPointerEvent<SVGGElement>): void => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return
    }

    const svg = event.currentTarget.ownerSVGElement

    if (!svg) {
      return
    }

    const matrix = svg.getScreenCTM()?.inverse()

    if (!matrix) {
      return
    }

    const point = svg.createSVGPoint()
    point.x = event.clientX
    point.y = event.clientY
    const transformed = point.matrixTransform(matrix)
    onPointerMove(transformed.x, transformed.y)
  }

  const handlePointerUp = (event: ReactPointerEvent<SVGGElement>): void => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <g
      ref={registerRef}
      className={`${styles.node} ${styles.hiddenNode}`}
      transform={`translate(${node.x} ${node.y + entryOffset})`}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <SkillNode skill={node} radius={radius} hovered showLabel signal />
    </g>
  )
}
