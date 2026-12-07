import type { BufferGeometry, IUniform } from 'three'

export type SceneTimeUniform = IUniform<number>
export type SceneDrawUniform = IUniform<number>

export interface SceneUniforms {
  time: SceneTimeUniform
  draw: SceneDrawUniform
}

export interface DrawWindow {
  start: number
  end: number
}

export interface MoonPhase {
  fraction: number
  phase: number
  waxing: boolean
}

export type OakId = 'foreground-left' | 'mid-right' | 'far-left'

export interface MossAnchor {
  x: number
  y: number
  z: number
  hang: number
  reveal: number
}

export interface OakPlacement {
  id: OakId
  x: number
  z: number
  scale: number
  reachDirection: 1 | -1
  seedOffset: number
  mossStrandCount: number
  detail: number
}

export interface OakModel {
  id: OakId
  geometry: BufferGeometry
  anchors: MossAnchor[]
}

export interface OakScene {
  geometry: BufferGeometry
  anchors: MossAnchor[]
}
