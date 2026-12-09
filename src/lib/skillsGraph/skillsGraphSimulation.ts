import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationNodeDatum,
} from 'd3-force'

import {
  getCategoryCenter,
  LABEL_OFFSET,
  NODE_RADIUS,
  SKILLS_GRAPH_HEIGHT,
  SKILLS_GRAPH_WIDTH,
} from '@/lib/skillsGraph/skillsGraphModel'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

export interface SkillsSimulationNode extends SimulationNodeDatum {
  x: number
  y: number
  categoryIndex: number
  collisionRadius: number
}

export type SkillsSimulation = Simulation<SkillsSimulationNode, undefined>

/** Alpha 0.3 decays below 0.01 in about 96 ticks, 1.6s at 60fps. */
export const ALPHA_DECAY = 0.035
export const ALPHA_MIN = 0.01

const RANDOM_SEED = 42
const LINK_DISTANCE = 70
const LINK_STRENGTH = 0.3
const CHARGE_STRENGTH = -40
const CENTER_STRENGTH = 0.06
const COLLIDE_ITERATIONS = 3
const EDGE_PADDING = 10

const createSeededRandom = (seed: number): (() => number) => {
  let state = seed
  return () => {
    state = (1664525 * state + 1013904223) % 4294967296
    return state / 4294967296
  }
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const createBoundsForce = (nodes: SkillsSimulationNode[]) => () => {
  for (const node of nodes) {
    const horizontalInset = node.collisionRadius
    node.x = clamp(node.x, horizontalInset, SKILLS_GRAPH_WIDTH - horizontalInset)
    node.y = clamp(
      node.y,
      NODE_RADIUS + EDGE_PADDING,
      SKILLS_GRAPH_HEIGHT - LABEL_OFFSET - EDGE_PADDING,
    )
  }
}

/** Same forces on the server (settle) and the client (live), so a settled layout stays put. */
export const createSkillsSimulation = (
  layout: SkillsGraphLayout,
): { simulation: SkillsSimulation; nodes: SkillsSimulationNode[] } => {
  const categoryCount = new Set(layout.nodes.map((node) => node.categoryIndex)).size
  const nodes: SkillsSimulationNode[] = layout.nodes.map((node) => ({
    x: node.x,
    y: node.y,
    categoryIndex: node.categoryIndex,
    collisionRadius: node.collisionRadius,
  }))
  const links = layout.links.map(([source, target]) => ({ source, target }))
  const getCenter = (node: SkillsSimulationNode) =>
    getCategoryCenter(node.categoryIndex, categoryCount)

  const simulation = forceSimulation(nodes)
    .randomSource(createSeededRandom(RANDOM_SEED))
    .alphaDecay(ALPHA_DECAY)
    .force('link', forceLink(links).distance(LINK_DISTANCE).strength(LINK_STRENGTH))
    .force('charge', forceManyBody().strength(CHARGE_STRENGTH))
    .force(
      'collide',
      forceCollide<SkillsSimulationNode>((node) => node.collisionRadius).iterations(
        COLLIDE_ITERATIONS,
      ),
    )
    .force('x', forceX<SkillsSimulationNode>((node) => getCenter(node).x).strength(CENTER_STRENGTH))
    .force('y', forceY<SkillsSimulationNode>((node) => getCenter(node).y).strength(CENTER_STRENGTH))
    .force('bounds', createBoundsForce(nodes))
    .stop()

  return { simulation, nodes }
}
