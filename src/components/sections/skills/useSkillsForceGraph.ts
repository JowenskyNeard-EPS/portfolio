'use client'

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react'
import type { Simulation } from 'd3-force'

import { skills } from '@/content/skills'
import type { SkillCategory } from '@/content/skills'
import { useSkillsGraphEntry } from '@/components/sections/skills/useSkillsGraphEntry'
import { useSkillsNodeDrag } from '@/components/sections/skills/useSkillsNodeDrag'
import {
  createSkillLinks,
  getCategoryCentroids,
  type GraphLink,
  type GraphNode,
} from '@/components/sections/skills/skills-graph'
import {
  createSkillsSimulation,
  createStaticSkillNodes,
} from '@/components/sections/skills/skillsSimulation'

interface UseSkillsForceGraphOptions {
  width: number
  height: number
  mode: 'interactive' | 'static'
  sectionRef: RefObject<HTMLElement | null>
  svgRef: RefObject<SVGSVGElement | null>
  onDragMove?: (x: number, y: number) => void
}

export interface SkillsGraphState {
  nodes: GraphNode[]
  links: GraphLink[]
  hoveredId: string | null
  selectedId: string | null
  edgesVisible: boolean
  labelsVisible: boolean
  entryOffset: number
  categoryCentroids: Partial<
    Record<SkillCategory, { x: number; y: number; label: string }>
  >
  activeCategory: SkillCategory | null
  onNodePointerEnter: (id: string) => void
  onNodePointerLeave: () => void
  onNodePointerDown: ReturnType<typeof useSkillsNodeDrag>['onNodePointerDown']
  onNodePointerUp: ReturnType<typeof useSkillsNodeDrag>['onNodePointerUp']
  onNodeClick: (id: string) => void
}

export const useSkillsForceGraph = ({
  width,
  height,
  mode,
  sectionRef,
  svgRef,
  onDragMove,
}: UseSkillsForceGraphOptions): SkillsGraphState => {
  const [nodes, setNodes] = useState<GraphNode[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [edgesVisible, setEdgesVisible] = useState(false)
  const [labelsVisible, setLabelsVisible] = useState(false)
  const [entryOffset, setEntryOffset] = useState(-100)

  const simulationRef = useRef<Simulation<GraphNode, undefined> | null>(null)
  const nodesRef = useRef<GraphNode[]>([])
  const hasGraphEnteredRef = useRef(false)

  const links = useMemo(() => createSkillLinks(skills), [])
  const isInteractive = mode === 'interactive'

  const activeCategory = useMemo(() => {
    const activeId = hoveredId ?? selectedId
    return activeId
      ? (nodes.find((node) => node.id === activeId)?.category ?? null)
      : null
  }, [hoveredId, nodes, selectedId])

  const categoryCentroids = useMemo(
    () => getCategoryCentroids(nodes),
    [nodes],
  )

  useEffect(() => {
    if (width <= 0 || height <= 0) {
      return undefined
    }

    if (!isInteractive) {
      const staticNodes = createStaticSkillNodes(skills, width, height)
      nodesRef.current = staticNodes
      setNodes(staticNodes.map((node) => ({ ...node })))
      setEdgesVisible(true)
      setLabelsVisible(true)
      setEntryOffset(0)
      simulationRef.current?.stop()
      simulationRef.current = null
      return undefined
    }

    const { nodes: simNodes, simulation } = createSkillsSimulation(
      skills,
      width,
      height,
    )

    nodesRef.current = simNodes
    setNodes(simNodes.map((node) => ({ ...node })))

    if (!hasGraphEnteredRef.current) {
      setEdgesVisible(false)
      setLabelsVisible(false)
      setEntryOffset(-100)
    }

    simulation.on('tick', () => {
      setNodes(nodesRef.current.map((node) => ({ ...node })))
    })

    simulationRef.current = simulation

    if (hasGraphEnteredRef.current) {
      simulation.alpha(0.45).restart()
    }

    return () => {
      simulation.stop()
      simulationRef.current = null
    }
  }, [height, isInteractive, width])

  const handleEdgesVisible = useCallback(() => {
    hasGraphEnteredRef.current = true
    setEdgesVisible(true)
  }, [])

  const handleLabelsVisible = useCallback(() => {
    setLabelsVisible(true)
  }, [])

  const handleEntryOffsetChange = useCallback((offset: number) => {
    if (offset === 0) {
      hasGraphEnteredRef.current = true
    }

    setEntryOffset(offset)
  }, [])

  useSkillsGraphEntry({
    enabled: isInteractive && width > 0 && height > 0,
    sectionRef,
    simulationRef,
    onEntryOffsetChange: handleEntryOffsetChange,
    onEdgesVisible: handleEdgesVisible,
    onLabelsVisible: handleLabelsVisible,
  })

  const { onNodePointerDown, onNodePointerUp } = useSkillsNodeDrag({
    enabled: isInteractive,
    svgRef,
    nodesRef,
    simulationRef,
    onDragMove,
  })

  const onNodePointerEnter = useCallback((id: string) => {
    setHoveredId(id)
  }, [])

  const onNodePointerLeave = useCallback(() => {
    setHoveredId(null)
  }, [])

  const onNodeClick = useCallback((id: string) => {
    if (isInteractive) {
      return
    }

    setSelectedId((current) => (current === id ? null : id))
  }, [isInteractive])

  return {
    nodes,
    links,
    hoveredId,
    selectedId,
    edgesVisible,
    labelsVisible,
    entryOffset,
    categoryCentroids,
    activeCategory,
    onNodePointerEnter,
    onNodePointerLeave,
    onNodePointerDown,
    onNodePointerUp,
    onNodeClick,
  }
}
