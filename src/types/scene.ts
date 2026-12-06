import type { BufferGeometry, IUniform } from 'three'

export type SceneTimeUniform = IUniform<number>

export interface MossAnchor {
  x: number
  y: number
  z: number
  hang: number
}

export interface OakPlacement {
  id: string
  x: number
  z: number
  scale: number
  reachDirection: 1 | -1
  seedOffset: number
  mossStrandCount: number
  detail: number
}

export interface OakModel {
  id: string
  geometry: BufferGeometry
  anchors: MossAnchor[]
}
