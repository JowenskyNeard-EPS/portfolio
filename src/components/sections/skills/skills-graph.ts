import type { Skill, SkillCategory } from '@/content/skills'

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  infrastructure: 'Infrastructure',
  design: 'Design',
  systems: 'Systems',
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'frontend',
  'backend',
  'infrastructure',
  'design',
  'systems',
]

export type GraphNode = Skill & {
  x: number
  y: number
  vx?: number
  vy?: number
  fx?: number | null
  fy?: number | null
}

export interface GraphLink {
  source: string
  target: string
}

const MIN_RADIUS = 12
const MAX_RADIUS = 56
const RADIUS_PER_MASTERY = 11

export const getNodeRadius = (mastery: number): number =>
  Math.min(MAX_RADIUS, Math.max(MIN_RADIUS, mastery * RADIUS_PER_MASTERY))

export const NODE_LABEL_GAP = 10

export const getNodeLabelY = (radius: number): number => radius + NODE_LABEL_GAP

export const getCollideRadius = (mastery: number): number => {
  const radius = getNodeRadius(mastery)
  const labelPadding = shouldShowNodeLabel(radius) ? 28 : 14

  return radius + labelPadding
}

export const shouldShowNodeLabel = (radius: number): boolean => radius >= 24

export const getCategoryAnchor = (
  category: SkillCategory,
  width: number,
  height: number,
): { x: number; y: number } => {
  const anchors: Record<SkillCategory, { x: number; y: number }> = {
    frontend: { x: width * 0.22, y: height * 0.28 },
    backend: { x: width * 0.78, y: height * 0.28 },
    infrastructure: { x: width * 0.22, y: height * 0.72 },
    design: { x: width * 0.78, y: height * 0.72 },
    systems: { x: width * 0.5, y: height * 0.5 },
  }

  return anchors[category]
}

export const createSkillLinks = (skills: Skill[]): GraphLink[] => {
  const links: GraphLink[] = []

  for (const category of SKILL_CATEGORIES) {
    const group = skills.filter((skill) => skill.category === category)

    for (let index = 0; index < group.length; index += 1) {
      for (let peer = index + 1; peer < group.length; peer += 1) {
        links.push({
          source: group[index].id,
          target: group[peer].id,
        })
      }
    }
  }

  return links
}

export const createGraphNodes = (
  skills: Skill[],
  width: number,
  height: number,
): GraphNode[] =>
  skills.map((skill, index) => {
    const anchor = getCategoryAnchor(skill.category, width, height)
    const angle = (index / skills.length) * Math.PI * 2

    return {
      ...skill,
      x: anchor.x + Math.cos(angle) * 32,
      y: anchor.y + Math.sin(angle) * 32,
    }
  })

export const layoutSkillsStatic = (
  skills: Skill[],
  width: number,
  height: number,
): GraphNode[] => {
  const rowHeight = height / (SKILL_CATEGORIES.length + 1)
  const marginX = 48

  return skills.map((skill) => {
    const rowIndex = SKILL_CATEGORIES.indexOf(skill.category)
    const rowSkills = skills.filter((item) => item.category === skill.category)
    const columnIndex = rowSkills.findIndex((item) => item.id === skill.id)
    const rowWidth = width - marginX * 2
    const spacing =
      rowSkills.length > 1 ? rowWidth / (rowSkills.length - 1) : 0

    return {
      ...skill,
      x:
        rowSkills.length === 1
          ? width / 2
          : marginX + spacing * columnIndex,
      y: rowHeight * (rowIndex + 1),
    }
  })
}

export const getCategoryCentroids = (
  nodes: GraphNode[],
): Partial<
  Record<SkillCategory, { x: number; y: number; label: string }>
> => {
  const centroids: Partial<
    Record<SkillCategory, { x: number; y: number; label: string }>
  > = {}

  for (const category of SKILL_CATEGORIES) {
    const group = nodes.filter((node) => node.category === category)

    if (group.length === 0) {
      continue
    }

    const x =
      group.reduce((total, node) => total + node.x, 0) / group.length
    const y =
      group.reduce((total, node) => total + node.y, 0) / group.length

    centroids[category] = {
      x,
      y,
      label: CATEGORY_LABELS[category],
    }
  }

  return centroids
}

export const getNodeOpacity = (
  node: GraphNode,
  activeId: string | null,
  activeCategory: SkillCategory | null,
): number => {
  if (!activeId || !activeCategory) {
    return 1
  }

  if (node.id === activeId) {
    return 1
  }

  return node.category === activeCategory ? 1 : 0.2
}
