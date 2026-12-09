import {
  setDimmedCategory,
  type SkillsGraphElements,
} from '@/lib/skillsGraph/skillsGraphDom'
import {
  SKILLS_GRAPH_HEIGHT,
  SKILLS_GRAPH_WIDTH,
  type Point,
} from '@/lib/skillsGraph/skillsGraphModel'
import type {
  SkillsSimulation,
  SkillsSimulationNode,
} from '@/lib/skillsGraph/skillsGraphSimulation'
import type { SkillsGraphLayout } from '@/types/skillsGraph'

export interface SkillsGraphPointerOptions {
  elements: SkillsGraphElements
  layout: SkillsGraphLayout
  simulation: SkillsSimulation
  dimmedClassName: string
  onReheat: () => void
}

type PointerEventName =
  | 'pointerdown'
  | 'pointermove'
  | 'pointerup'
  | 'pointercancel'
  | 'pointerenter'
  | 'pointerleave'

const DRAG_ALPHA_TARGET = 0.3

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const toGraphPoint = (svg: SVGSVGElement, event: PointerEvent): Point | null => {
  const matrix = svg.getScreenCTM()
  if (!matrix) {
    return null
  }
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
    matrix.inverse(),
  )
  return {
    x: clamp(point.x, 0, SKILLS_GRAPH_WIDTH),
    y: clamp(point.y, 0, SKILLS_GRAPH_HEIGHT),
  }
}

const pinNode = (node: SkillsSimulationNode, point: Point | null): void => {
  if (!point) {
    return
  }
  node.fx = point.x
  node.fy = point.y
}

const bindNode = (
  nodeElement: SVGGElement,
  node: SkillsSimulationNode,
  options: SkillsGraphPointerOptions,
): (() => void) => {
  const { elements, layout, simulation, dimmedClassName, onReheat } = options
  const isDragging = (event: PointerEvent) =>
    nodeElement.hasPointerCapture(event.pointerId)

  const handlePointerDown = (event: PointerEvent) => {
    event.preventDefault()
    nodeElement.setPointerCapture(event.pointerId)
    pinNode(node, toGraphPoint(elements.svg, event))
    simulation.alphaTarget(DRAG_ALPHA_TARGET)
    onReheat()
  }
  const handlePointerMove = (event: PointerEvent) => {
    if (isDragging(event)) {
      pinNode(node, toGraphPoint(elements.svg, event))
    }
  }
  const handlePointerRelease = (event: PointerEvent) => {
    if (!isDragging(event)) {
      return
    }
    nodeElement.releasePointerCapture(event.pointerId)
    node.fx = null
    node.fy = null
    simulation.alphaTarget(0)
  }
  const handlePointerEnter = () => {
    setDimmedCategory(elements, layout, node.categoryIndex, dimmedClassName)
  }
  const handlePointerLeave = (event: PointerEvent) => {
    if (!isDragging(event)) {
      setDimmedCategory(elements, layout, null, dimmedClassName)
    }
  }

  const listeners: [PointerEventName, (event: PointerEvent) => void][] = [
    ['pointerdown', handlePointerDown],
    ['pointermove', handlePointerMove],
    ['pointerup', handlePointerRelease],
    ['pointercancel', handlePointerRelease],
    ['pointerenter', handlePointerEnter],
    ['pointerleave', handlePointerLeave],
  ]
  listeners.forEach(([type, listener]) => {
    nodeElement.addEventListener(type, listener)
  })
  return () => {
    listeners.forEach(([type, listener]) => {
      nodeElement.removeEventListener(type, listener)
    })
  }
}

/** Drag pins a node and reheats; release unpins and lets it settle. Hover dims the other categories. */
export const bindSkillsGraphPointer = (
  nodes: SkillsSimulationNode[],
  options: SkillsGraphPointerOptions,
): (() => void) => {
  const unbinders = options.elements.nodes.map((nodeElement, index) =>
    bindNode(nodeElement, nodes[index], options),
  )
  return () => {
    unbinders.forEach((unbind) => unbind())
    setDimmedCategory(options.elements, options.layout, null, options.dimmedClassName)
  }
}
