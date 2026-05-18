'use client'

import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react'
import type { Simulation } from 'd3-force'

import type { GraphNode } from '@/components/sections/skills/skills-graph'

interface UseSkillsNodeDragOptions {
  enabled: boolean
  svgRef: RefObject<SVGSVGElement | null>
  nodesRef: RefObject<GraphNode[] | null>
  simulationRef: RefObject<Simulation<GraphNode, undefined> | null>
  onDragMove?: (x: number, y: number) => void
}

export const useSkillsNodeDrag = ({
  enabled,
  svgRef,
  nodesRef,
  simulationRef,
  onDragMove,
}: UseSkillsNodeDragOptions) => {
  const dragIdRef = useRef<string | null>(null)

  const onNodePointerDown = useCallback(
    (id: string, event: ReactPointerEvent<SVGGElement>) => {
      if (!enabled) {
        return
      }

      const nodes = nodesRef.current

      if (!nodes) {
        return
      }

      const node = nodes.find((item) => item.id === id)

      if (!node) {
        return
      }

      dragIdRef.current = id
      node.fx = node.x
      node.fy = node.y
      event.currentTarget.setPointerCapture(event.pointerId)
      simulationRef.current?.alphaTarget(0.3).restart()
    },
    [enabled, nodesRef, simulationRef],
  )

  const onNodePointerUp = useCallback(() => {
    const dragId = dragIdRef.current

    if (!dragId) {
      return
    }

    const nodes = nodesRef.current
    const node = nodes?.find((item) => item.id === dragId)

    if (node) {
      node.fx = null
      node.fy = null
    }

    dragIdRef.current = null
    simulationRef.current?.alphaTarget(0)
  }, [nodesRef, simulationRef])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const handlePointerMove = (event: PointerEvent): void => {
      const dragId = dragIdRef.current
      const svg = svgRef.current
      const matrix = svg?.getScreenCTM()?.inverse()

      if (!dragId || !svg || !matrix) {
        return
      }

      const nodes = nodesRef.current
      const node = nodes?.find((item) => item.id === dragId)

      if (!node) {
        return
      }

      const point = svg.createSVGPoint()
      point.x = event.clientX
      point.y = event.clientY
      const transformed = point.matrixTransform(matrix)

      node.fx = transformed.x
      node.fy = transformed.y
      onDragMove?.(transformed.x, transformed.y)
      simulationRef.current?.alpha(0.3).restart()
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', onNodePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', onNodePointerUp)
    }
  }, [enabled, nodesRef, onDragMove, onNodePointerUp, simulationRef, svgRef])

  return { onNodePointerDown, onNodePointerUp }
}
