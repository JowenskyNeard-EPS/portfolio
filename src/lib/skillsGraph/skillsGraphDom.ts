import type { Point } from '@/lib/skillsGraph/skillsGraphModel'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

export interface SkillsGraphElements {
  svg: SVGSVGElement
  lines: SVGLineElement[]
  nodes: SVGGElement[]
}

const isLineElement = (element: Element): element is SVGLineElement =>
  element instanceof SVGLineElement

const isGroupElement = (element: Element): element is SVGGElement =>
  element instanceof SVGGElement

const formatCoordinate = (value: number): string =>
  String(Math.round(value * 10) / 10)

/** Reads the SkillsGraph markup by structure; null if it does not match the layout. */
export const collectGraphElements = (
  container: HTMLElement,
  layout: SkillsGraphLayout,
): SkillsGraphElements | null => {
  const svg = container.firstElementChild
  if (!(svg instanceof SVGSVGElement)) {
    return null
  }
  const [edgeGroup, nodeGroup] = Array.from(svg.children)
  if (!edgeGroup || !nodeGroup) {
    return null
  }
  const lines = Array.from(edgeGroup.children).filter(isLineElement)
  const nodes = Array.from(nodeGroup.children).filter(isGroupElement)
  if (lines.length !== layout.links.length || nodes.length !== layout.nodes.length) {
    return null
  }
  return { svg, lines, nodes }
}

export const writePositions = (
  elements: SkillsGraphElements,
  positions: readonly Point[],
  links: SkillsGraphLayout['links'],
): void => {
  elements.nodes.forEach((nodeElement, index) => {
    const { x, y } = positions[index]
    nodeElement.setAttribute(
      'transform',
      `translate(${formatCoordinate(x)} ${formatCoordinate(y)})`,
    )
  })
  elements.lines.forEach((line, index) => {
    const [sourceIndex, targetIndex] = links[index]
    line.setAttribute('x1', formatCoordinate(positions[sourceIndex].x))
    line.setAttribute('y1', formatCoordinate(positions[sourceIndex].y))
    line.setAttribute('x2', formatCoordinate(positions[targetIndex].x))
    line.setAttribute('y2', formatCoordinate(positions[targetIndex].y))
  })
}

export const setDimmedCategory = (
  elements: SkillsGraphElements,
  layout: SkillsGraphLayout,
  categoryIndex: number | null,
  dimmedClassName: string,
): void => {
  const isDimmed = (nodeIndex: number): boolean =>
    categoryIndex !== null && layout.nodes[nodeIndex].categoryIndex !== categoryIndex

  elements.nodes.forEach((nodeElement, index) => {
    nodeElement.classList.toggle(dimmedClassName, isDimmed(index))
  })
  elements.lines.forEach((line, index) => {
    line.classList.toggle(dimmedClassName, isDimmed(layout.links[index][0]))
  })
}
