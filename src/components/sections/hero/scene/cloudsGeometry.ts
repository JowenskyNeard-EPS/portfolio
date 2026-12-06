import { BufferGeometry, Float32BufferAttribute } from 'three'

import {
  CLOUD_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import type { Rng } from '@/components/sections/hero/scene/rng'
import { TAU, lerp } from '@/components/sections/hero/scene/sceneConstants'
import {
  SKY_MIN_SCREEN_Y,
  getSkyPlanePoint,
} from '@/components/sections/hero/scene/skyLayout'

export const CLOUD_HALF_SPAN = 80
export const CLOUD_EDGE_START = 52

const CLOUD_DISTANCE = 115
const WISP_COUNT = 5
const MAX_WISP_CENTER_X = 55
const MAX_SCREEN_Y = 0.8
const MIN_LENGTH = 24
const MAX_LENGTH = 42
const MIN_SPEED = 0.35
const MAX_SPEED = 0.7
const POINTS_PER_STRAND = 36
const TAPER_CURVE = 0.8
const SECONDARY_ALPHA_FACTOR = 0.7

interface Wisp {
  centerX: number
  centerY: number
  centerZ: number
  speed: number
  length: number
}

interface CloudArrays {
  positions: number[]
  alphas: number[]
  wisps: number[]
  indices: number[]
}

const createWisp = (rng: Rng, wispIndex: number): Wisp => {
  const slot = (wispIndex + rng() * 0.6) / WISP_COUNT
  const screenY = lerp(SKY_MIN_SCREEN_Y + 0.04, MAX_SCREEN_Y, rng())
  const [, centerY, centerZ] = getSkyPlanePoint(0, screenY, CLOUD_DISTANCE)

  return {
    centerX: lerp(-MAX_WISP_CENTER_X, MAX_WISP_CENTER_X, slot),
    centerY,
    centerZ,
    speed: lerp(MIN_SPEED, MAX_SPEED, rng()),
    length: lerp(MIN_LENGTH, MAX_LENGTH, rng()),
  }
}

const addStrand = (
  arrays: CloudArrays,
  rng: Rng,
  wisp: Wisp,
  strandIndex: number,
): void => {
  const isPrimary = strandIndex === 0
  const strandLength = isPrimary
    ? wisp.length
    : wisp.length * lerp(0.5, 0.8, rng())
  const offsetX = isPrimary ? 0 : lerp(-0.15, 0.15, rng()) * wisp.length
  const offsetY = -strandIndex * lerp(0.5, 0.9, rng())
  const waveCount = lerp(0.6, 1.2, rng())
  const wavePhase = rng() * TAU
  const amplitude = lerp(0.35, 0.9, rng())
  const baseAlpha =
    lerp(0.5, 1, rng()) * (isPrimary ? 1 : SECONDARY_ALPHA_FACTOR)
  const firstIndex = arrays.positions.length / 3

  for (let pointIndex = 0; pointIndex < POINTS_PER_STRAND; pointIndex += 1) {
    const amount = pointIndex / (POINTS_PER_STRAND - 1)
    const taper = Math.sin(amount * Math.PI)
    const wave = Math.sin(amount * TAU * waveCount + wavePhase)

    arrays.positions.push(
      wisp.centerX + offsetX + (amount - 0.5) * strandLength,
      wisp.centerY + offsetY + amplitude * wave * taper,
      wisp.centerZ,
    )
    arrays.alphas.push(baseAlpha * Math.pow(taper, TAPER_CURVE))
    arrays.wisps.push(wisp.centerX, wisp.speed)

    if (pointIndex > 0) {
      arrays.indices.push(firstIndex + pointIndex - 1, firstIndex + pointIndex)
    }
  }
}

export const createCloudsGeometry = (): BufferGeometry => {
  const rng = createSceneRng(CLOUD_SEED_OFFSET)
  const arrays: CloudArrays = {
    positions: [],
    alphas: [],
    wisps: [],
    indices: [],
  }

  for (let wispIndex = 0; wispIndex < WISP_COUNT; wispIndex += 1) {
    const wisp = createWisp(rng, wispIndex)
    const strandCount = 2 + Math.floor(rng() * 2)

    for (let strandIndex = 0; strandIndex < strandCount; strandIndex += 1) {
      addStrand(arrays, rng, wisp, strandIndex)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new Float32BufferAttribute(arrays.positions, 3),
  )
  geometry.setAttribute('aAlpha', new Float32BufferAttribute(arrays.alphas, 1))
  geometry.setAttribute('aWisp', new Float32BufferAttribute(arrays.wisps, 2))
  geometry.setIndex(arrays.indices)
  return geometry
}
