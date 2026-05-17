'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import styles from './SkillsGraph.module.css'

import { SkillsGraphView } from '@/components/sections/SkillsGraphView'
import { Tooltip } from '@/components/ui/Tooltip'
import { skills } from '@/content/skills'
import { useCursor } from '@/hooks/useCursor'
import { useSkillsForceGraph } from '@/hooks/useSkillsForceGraph'
import { CURSOR_STATES } from '@/lib/cursor'

interface SkillsGraphProps {
  mode: 'interactive' | 'static'
  sectionRef: React.RefObject<HTMLElement | null>
}

const GRAPH_MIN_HEIGHT = 520

export const SkillsGraph = ({ mode, sectionRef }: SkillsGraphProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const nodeRefs = useRef<Map<string, SVGGElement>>(new Map())
  const [size, setSize] = useState({ width: 0, height: GRAPH_MIN_HEIGHT })
  const [tooltipAnchor, setTooltipAnchor] = useState<DOMRect | null>(null)
  const { setState } = useCursor()

  const graph = useSkillsForceGraph({
    width: size.width,
    height: size.height,
    mode,
    sectionRef,
    svgRef,
  })

  const nodesById = useMemo(
    () => new Map(graph.nodes.map((node) => [node.id, node])),
    [graph.nodes],
  )

  const activeId = graph.hoveredId ?? graph.selectedId
  const activeSkill = activeId
    ? (skills.find((skill) => skill.id === activeId) ?? null)
    : null

  const registerNodeRef = (id: string, element: SVGGElement | null): void => {
    if (element) {
      nodeRefs.current.set(id, element)
      return
    }

    nodeRefs.current.delete(id)
  }

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return undefined
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry) {
        return
      }

      setSize({
        width: entry.contentRect.width,
        height: Math.max(GRAPH_MIN_HEIGHT, entry.contentRect.height),
      })
    })

    observer.observe(container)

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!activeId) {
      setTooltipAnchor(null)
      return
    }

    setTooltipAnchor(nodeRefs.current.get(activeId)?.getBoundingClientRect() ?? null)
  }, [activeId, graph.nodes, graph.entryOffset])

  const handleNodeEnter = (id: string): void => {
    graph.onNodePointerEnter(id)
    setState(CURSOR_STATES.hover)
  }

  const handleNodeLeave = (): void => {
    graph.onNodePointerLeave()
    setState(CURSOR_STATES.default)
  }

  return (
    <div ref={containerRef} className={styles.container}>
      <SkillsGraphView
        model={{
          svgRef,
          graph,
          nodesById,
          mode,
          width: size.width,
          height: size.height,
          registerNodeRef,
          onNodeEnter: handleNodeEnter,
          onNodeLeave: handleNodeLeave,
        }}
      />

      <Tooltip
        skill={activeSkill}
        anchor={tooltipAnchor}
        visible={Boolean(activeSkill)}
      />
    </div>
  )
}
