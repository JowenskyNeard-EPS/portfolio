'use client'

import type { KeyboardEvent, RefObject } from 'react'

import styles from './SkillsGraph.module.css'

import { SkillNode } from '@/components/sections/skills/SkillNode'
import { SkillsHiddenNodeView } from '@/components/sections/skills/SkillsHiddenNode'
import type { HiddenSkillNode } from '@/components/sections/skills/useSkillsHiddenNode'
import type { SkillsGraphState } from '@/components/sections/skills/useSkillsForceGraph'
import {
  getNodeOpacity,
  getNodeRadius,
  shouldShowNodeLabel,
  type GraphLink,
  type GraphNode,
} from '@/components/sections/skills/skills-graph'

export interface SkillsGraphViewModel {
  svgRef: RefObject<SVGSVGElement | null>
  graph: SkillsGraphState
  nodesById: Map<string, GraphNode>
  mode: 'interactive' | 'static'
  width: number
  height: number
  registerNodeRef: (id: string, element: SVGGElement | null) => void
  onNodeEnter: (id: string) => void
  onNodeLeave: () => void
  onNodeFocus: (id: string) => void
  onNodeBlur: () => void
  onNodeKeyDown: (event: KeyboardEvent<SVGGElement>, id: string) => void
  hidden?: {
    node: HiddenSkillNode
    revealed: boolean
    registerRef: (element: SVGGElement | null) => void
    onPointerMove: (x: number, y: number) => void
    onEnter: () => void
    onLeave: () => void
  }
}

interface SkillsGraphViewProps {
  model: SkillsGraphViewModel
}

export const SkillsGraphView = ({ model }: SkillsGraphViewProps) => {
  const {
    svgRef,
    graph,
    nodesById,
    mode,
    width,
    height,
    registerNodeRef,
    onNodeEnter,
    onNodeLeave,
    onNodeFocus,
    onNodeBlur,
    onNodeKeyDown,
    hidden,
  } = model

  const activeId = graph.hoveredId ?? graph.selectedId

  return (
    <svg
      ref={svgRef as RefObject<SVGSVGElement>}
      className={styles.svg}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Force-directed graph of technical skills grouped by category"
    >
      <title>Skills force-directed graph</title>
      <g
        className={[
          styles.edges,
          graph.edgesVisible ? styles.edgesVisible : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      >
        {graph.links.map((link: GraphLink) => {
          const source = nodesById.get(link.source)
          const target = nodesById.get(link.target)

          if (!source || !target) {
            return null
          }

          return (
            <line
              key={`${link.source}-${link.target}`}
              x1={source.x}
              y1={source.y + graph.entryOffset}
              x2={target.x}
              y2={target.y + graph.entryOffset}
            />
          )
        })}
      </g>

      {Object.values(graph.categoryCentroids).map((centroid) => (
        <text
          key={centroid.label}
          x={centroid.x}
          y={centroid.y + graph.entryOffset - 28}
          className={[
            styles.categoryLabel,
            graph.labelsVisible ? styles.categoryVisible : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        >
          {centroid.label}
        </text>
      ))}

      {hidden?.revealed ? (
        <SkillsHiddenNodeView
          node={hidden.node}
          entryOffset={graph.entryOffset}
          registerRef={hidden.registerRef}
          onPointerMove={hidden.onPointerMove}
          onEnter={hidden.onEnter}
          onLeave={hidden.onLeave}
        />
      ) : null}

      {graph.nodes.map((node) => {
        const radius = getNodeRadius(node.mastery)
        const isActive = activeId === node.id
        const opacity = getNodeOpacity(node, activeId, graph.activeCategory)
        const showLabel =
          isActive || shouldShowNodeLabel(radius) || mode === 'static'

        return (
          <g
            key={node.id}
            ref={(element) => registerNodeRef(node.id, element)}
            className={styles.node}
            style={{ opacity }}
            transform={`translate(${node.x} ${node.y + graph.entryOffset}) scale(${isActive ? 1.2 : 1})`}
            tabIndex={0}
            role="button"
            aria-label={node.name}
            onPointerEnter={() => onNodeEnter(node.id)}
            onPointerLeave={onNodeLeave}
            onFocus={() => onNodeFocus(node.id)}
            onBlur={onNodeBlur}
            onKeyDown={(event) => onNodeKeyDown(event, node.id)}
            onPointerDown={(event) => graph.onNodePointerDown(node.id, event)}
            onPointerUp={graph.onNodePointerUp}
            onClick={() => graph.onNodeClick(node.id)}
          >
            <SkillNode
              skill={node}
              radius={radius}
              hovered={isActive}
              showLabel={showLabel}
            />
          </g>
        )
      })}
    </svg>
  )
}
