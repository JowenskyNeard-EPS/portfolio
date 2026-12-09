import type { SkillGroup } from '@/content/skills'
import type {
  SkillsGraphLayout,
  SkillsGraphLink,
  SkillsGraphNode,
} from '@/types/skillsGraph'

export const SKILLS_GRAPH_WIDTH = 960
export const SKILLS_GRAPH_HEIGHT = 600
export const NODE_RADIUS = 6
export const LABEL_OFFSET = 24
/** In viewBox units: at 768px the graph is about 676px wide, so 18 renders at 12.7px. */
export const LABEL_FONT_SIZE = 18

const CATEGORY_COLUMNS = 3
const LABEL_CHARACTER_WIDTH = 0.52
const LABEL_GAP = 8
const MIN_COLLISION_RADIUS = 30
const START_RING_RADIUS = 110

export interface Point {
  x: number
  y: number
}

/** Drops a parenthetical, so "AWS (ECS Fargate, ...)" reads "AWS". */
export const getSkillLabel = (name: string): string => name.split(' (')[0]

const getCollisionRadius = (label: string): number => {
  const labelHalfWidth = (label.length * LABEL_FONT_SIZE * LABEL_CHARACTER_WIDTH) / 2
  return Math.max(MIN_COLLISION_RADIUS, labelHalfWidth + LABEL_GAP)
}

export const getCategoryCenter = (
  categoryIndex: number,
  categoryCount: number,
): Point => {
  const rowCount = Math.ceil(categoryCount / CATEGORY_COLUMNS)
  const column = categoryIndex % CATEGORY_COLUMNS
  const row = Math.floor(categoryIndex / CATEGORY_COLUMNS)
  return {
    x: ((column + 0.5) / CATEGORY_COLUMNS) * SKILLS_GRAPH_WIDTH,
    y: ((row + 0.5) / rowCount) * SKILLS_GRAPH_HEIGHT,
  }
}

const buildCategoryNodes = (
  group: SkillGroup,
  categoryIndex: number,
  categoryCount: number,
): SkillsGraphNode[] => {
  const center = getCategoryCenter(categoryIndex, categoryCount)
  return group.items.map((name, itemIndex) => {
    const angle = (itemIndex / group.items.length) * Math.PI * 2
    const label = getSkillLabel(name)
    return {
      id: `${group.id}-${itemIndex}`,
      label,
      categoryIndex,
      collisionRadius: getCollisionRadius(label),
      x: center.x + Math.cos(angle) * START_RING_RADIUS,
      y: center.y + Math.sin(angle) * START_RING_RADIUS,
    }
  })
}

const buildCategoryRing = (
  firstIndex: number,
  itemCount: number,
): SkillsGraphLink[] =>
  Array.from(Array(itemCount).keys()).map((offset): SkillsGraphLink => [
    firstIndex + offset,
    firstIndex + ((offset + 1) % itemCount),
  ])

/** Nodes start on a ring around their category center; each category's skills link into a closed ring. */
export const buildSkillsGraph = (
  groups: readonly SkillGroup[],
): SkillsGraphLayout => {
  const nodes = groups.flatMap((group, categoryIndex) =>
    buildCategoryNodes(group, categoryIndex, groups.length),
  )
  let firstIndex = 0
  const links = groups.flatMap((group) => {
    const ring = buildCategoryRing(firstIndex, group.items.length)
    firstIndex += group.items.length
    return ring
  })
  return { nodes, links }
}
