import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
} from 'd3-force'

import type { Skill } from '@/content/skills'
import {
  createGraphNodes,
  createSkillLinks,
  getCategoryAnchor,
  getCollideRadius,
  layoutSkillsStatic,
  type GraphLink,
  type GraphNode,
} from '@/components/sections/skills/skills-graph'

export const createSkillsSimulation = (
  skills: Skill[],
  width: number,
  height: number,
): {
  nodes: GraphNode[]
  links: GraphLink[]
  simulation: Simulation<GraphNode, undefined>
} => {
  const nodes = createGraphNodes(skills, width, height)
  const links = createSkillLinks(skills)

  const simulation = forceSimulation<GraphNode>(nodes)
    .force('charge', forceManyBody<GraphNode>().strength(-110))
    .force(
      'link',
      forceLink<GraphNode, GraphLink>(links)
        .id((node) => node.id)
        .distance(78),
    )
    .force('center', forceCenter(width / 2, height / 2))
    .force(
      'collide',
      forceCollide<GraphNode>().radius((node) => getCollideRadius(node.mastery)),
    )
    .force(
      'x',
      forceX<GraphNode>((node) =>
        getCategoryAnchor(node.category, width, height).x,
      ).strength(0.12),
    )
    .force(
      'y',
      forceY<GraphNode>((node) =>
        getCategoryAnchor(node.category, width, height).y,
      ).strength(0.12),
    )
    .alpha(0)
    .stop()

  return { nodes, links, simulation }
}

export const createStaticSkillNodes = (
  skills: Skill[],
  width: number,
  height: number,
): GraphNode[] => layoutSkillsStatic(skills, width, height)
