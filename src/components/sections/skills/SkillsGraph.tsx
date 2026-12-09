import {
  LABEL_FONT_SIZE,
  LABEL_OFFSET,
  NODE_RADIUS,
  SKILLS_GRAPH_HEIGHT,
  SKILLS_GRAPH_WIDTH,
} from '@/lib/skillsGraph/skillsGraphModel'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

import styles from './SkillsGraph.module.css'

interface SkillsGraphProps {
  layout: SkillsGraphLayout
}

const VIEW_BOX = `0 0 ${SKILLS_GRAPH_WIDTH} ${SKILLS_GRAPH_HEIGHT}`

/**
 * Settled layout as plain SVG. The live layer reads it by structure:
 * first child group holds one line per link, second one group per node.
 */
export const SkillsGraph = ({ layout }: SkillsGraphProps) => {
  const { nodes, links } = layout

  return (
    <svg
      className={styles.svg}
      viewBox={VIEW_BOX}
      aria-hidden="true"
      focusable="false"
      data-skills-graph=""
    >
      <g className={styles.edges}>
        {links.map(([sourceIndex, targetIndex]) => (
          <line
            key={`${sourceIndex}-${targetIndex}`}
            x1={nodes[sourceIndex].x}
            y1={nodes[sourceIndex].y}
            x2={nodes[targetIndex].x}
            y2={nodes[targetIndex].y}
          />
        ))}
      </g>
      <g>
        {nodes.map((node) => (
          <g
            key={node.id}
            className={styles.node}
            transform={`translate(${node.x} ${node.y})`}
            data-step={node.categoryIndex}
          >
            <circle r={NODE_RADIUS} />
            <text
              className={styles.label}
              y={LABEL_OFFSET}
              fontSize={LABEL_FONT_SIZE}
            >
              {node.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}
