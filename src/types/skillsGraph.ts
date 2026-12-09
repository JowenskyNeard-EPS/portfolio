export interface SkillsGraphNode {
  id: string
  label: string
  categoryIndex: number
  collisionRadius: number
  x: number
  y: number
}

/** Source and target as indexes into the node list. */
export type SkillsGraphLink = [number, number]

export interface SkillsGraphLayout {
  nodes: SkillsGraphNode[]
  links: SkillsGraphLink[]
}
