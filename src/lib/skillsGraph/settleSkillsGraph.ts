import 'server-only'

import { buildSkillsGraph } from '@/lib/skillsGraph/skillsGraphModel'
import { createSkillsSimulation } from '@/lib/skillsGraph/skillsGraphSimulation'
import type { SkillGroup } from '@/content/skills'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

const SETTLE_TICKS = 300

const roundToTenth = (value: number): number => Math.round(value * 10) / 10

/** Runs the simulation to rest synchronously. Seeded and fixed-length, so every build gives the same layout. */
export const settleSkillsGraph = (
  groups: readonly SkillGroup[],
): SkillsGraphLayout => {
  const initialLayout = buildSkillsGraph(groups)
  const { simulation, nodes } = createSkillsSimulation(initialLayout)

  simulation.tick(SETTLE_TICKS)

  return {
    links: initialLayout.links,
    nodes: initialLayout.nodes.map((node, index) => ({
      ...node,
      x: roundToTenth(nodes[index].x),
      y: roundToTenth(nodes[index].y),
    })),
  }
}
