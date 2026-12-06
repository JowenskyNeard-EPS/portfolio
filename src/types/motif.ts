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
