export interface MotifPath {
  viewBox: string
  paths: string[]
}

export interface MotifEllipse {
  cx: number
  cy: number
  rx: number
  ry: number
}

export interface MotifEllipses {
  viewBox: string
  ellipses: MotifEllipse[]
}

export interface ProjectedBounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

export type PathSegment = [number, number, number, number]

export type DividerKind = 'bank' | 'waterline'

export interface DividerPath {
  d: string
  drawStart: number
  drawSpan: number
}

export interface DividerSvg {
  viewBox: string
  paths: DividerPath[]
}

export interface DividerPaths {
  line: DividerSvg
  ripples: DividerSvg | null
}
