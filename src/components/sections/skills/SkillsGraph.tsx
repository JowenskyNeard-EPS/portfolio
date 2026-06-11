'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import styles from './SkillsGraph.module.css'

import { SkillsGraphView } from '@/components/sections/skills/SkillsGraphView'
import { Tooltip } from '@/components/ui/Tooltip'
import { skills } from '@/content/skills'
import { useCursor } from '@/hooks/useCursor'
import { ScrollTrigger } from '@/lib/gsap'
import { useSkillsGraphKeys } from '@/components/sections/skills/useSkillsGraphKeys'
import { useSkillsForceGraph } from '@/components/sections/skills/useSkillsForceGraph'
import { useSkillsHiddenNode } from '@/components/sections/skills/useSkillsHiddenNode'
import { CURSOR_STATES } from '@/lib/cursor'

interface SkillsGraphProps {
  mode: 'interactive' | 'static'
  sectionRef: React.RefObject<HTMLElement | null>
}

const GRAPH_MIN_HEIGHT = 640

export const SkillsGraph = ({ mode, sectionRef }: SkillsGraphProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const nodeRefs = useRef<Map<string, SVGGElement>>(new Map())
  const [size, setSize] = useState({ width: 0, height: GRAPH_MIN_HEIGHT })
  const [tooltipAnchor, setTooltipAnchor] = useState<DOMRect | null>(null)
  const [hiddenHovered, setHiddenHovered] = useState(false)
  const [keyboardFocusedId, setKeyboardFocusedId] = useState<string | null>(
    null,
  )
  const { setState } = useCursor()

  const isInteractive = mode === 'interactive'

  const hidden = useSkillsHiddenNode({
    width: size.width,
    height: size.height,
    enabled: isInteractive,
  })

  const graph = useSkillsForceGraph({
    width: size.width,
    height: size.height,
    mode,
    sectionRef,
    svgRef,
    onDragMove: hidden.onDragMove,
  })

  const clearKeyboardFocus = useCallback(() => {
    setKeyboardFocusedId(null)
    graph.onNodePointerLeave()
  }, [graph])

  const handleActivateNode = useCallback(
    (id: string) => {
      graph.onNodeClick(id)
      setKeyboardFocusedId(id)
    },
    [graph],
  )

  const { handleNodeFocus, handleNodeBlur, handleNodeKeyDown } =
    useSkillsGraphKeys({
      focusedId: keyboardFocusedId,
      onFocusNode: (id) => {
        setKeyboardFocusedId(id)
        graph.onNodePointerEnter(id)
        setState(CURSOR_STATES.hover)
      },
      onClearFocus: () => {
        clearKeyboardFocus()
        setState(CURSOR_STATES.default)
      },
      onActivateNode: handleActivateNode,
    })

  const nodesById = useMemo(
    () => new Map(graph.nodes.map((node) => [node.id, node])),
    [graph.nodes],
  )

  const activeId =
    graph.hoveredId ?? keyboardFocusedId ?? graph.selectedId
  const activeSkill = activeId
    ? (skills.find((skill) => skill.id === activeId) ?? null)
    : null
  const showHiddenTooltip = hiddenHovered && hidden.revealed

  const registerNodeRef = (id: string, element: SVGGElement | null): void => {
    if (element) {
      nodeRefs.current.set(id, element)
      return
    }

    nodeRefs.current.delete(id)
  }

  const registerHiddenRef = (element: SVGGElement | null): void => {
    hidden.nodeRef.current = element

    if (element) {
      nodeRefs.current.set('hidden', element)
      return
    }

    nodeRefs.current.delete('hidden')
  }

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return undefined
    }

    const updateSize = (width: number, height: number): void => {
      if (width <= 0) {
        return
      }

      setSize({
        width,
        height: Math.max(GRAPH_MIN_HEIGHT, height),
      })
    }

    const readSize = (): void => {
      const rect = container.getBoundingClientRect()
      updateSize(rect.width, rect.height)
    }

    readSize()

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]

      if (!entry) {
        return
      }

      updateSize(entry.contentRect.width, entry.contentRect.height)
    })

    observer.observe(container)

    const frame = window.requestAnimationFrame(readSize)

    void document.fonts.ready.then(() => {
      readSize()
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!activeId && !showHiddenTooltip) {
      setTooltipAnchor(null)
      return
    }

    const refKey = showHiddenTooltip ? 'hidden' : activeId
    setTooltipAnchor(
      refKey ? (nodeRefs.current.get(refKey)?.getBoundingClientRect() ?? null) : null,
    )
  }, [activeId, graph.entryOffset, graph.nodes, hidden.revealed, showHiddenTooltip])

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
          onNodeFocus: handleNodeFocus,
          onNodeBlur: handleNodeBlur,
          onNodeKeyDown: handleNodeKeyDown,
          hidden: {
            node: hidden.hiddenNode,
            revealed: hidden.revealed,
            registerRef: registerHiddenRef,
            onPointerMove: hidden.onHiddenPointerMove,
            onEnter: () => {
              setHiddenHovered(true)
              setState(CURSOR_STATES.hover)
            },
            onLeave: () => {
              setHiddenHovered(false)
              setState(CURSOR_STATES.default)
            },
          },
        }}
      />

      <Tooltip
        skill={
          showHiddenTooltip
            ? {
                id: 'hidden',
                name: hidden.hiddenNode.name,
                category: 'systems',
                mastery: hidden.hiddenNode.mastery,
                years: 0,
                context: hidden.hiddenNode.note,
              }
            : activeSkill
        }
        note={showHiddenTooltip ? hidden.hiddenNode.note : undefined}
        anchor={tooltipAnchor}
        visible={Boolean(activeSkill) || showHiddenTooltip}
      />
    </div>
  )
}
