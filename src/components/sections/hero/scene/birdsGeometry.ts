import { BufferGeometry, Float32BufferAttribute } from 'three'

import {
  BIRD_APPEAR_WINDOW,
  BIRD_FADE_DURATION,
} from '@/components/sections/hero/scene/drawOnTimeline'
import {
  BIRD_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import type { Rng } from '@/components/sections/hero/scene/rng'
import { TAU, lerp } from '@/components/sections/hero/scene/sceneConstants'
import {
  getSkyPlanePoint,
  getSkyUnitsPerScreenX,
  getSkyUnitsPerScreenY,
} from '@/components/sections/hero/scene/skyLayout'
import type { SkyPoint } from '@/components/sections/hero/scene/skyLayout'

export const BIRD_COUNT = 4
export const BIRD_MIN_SCREEN_Y = 0.46
export const BIRD_MAX_SCREEN_Y = 0.78
export const BIRD_MAX_PATH_SCREEN_X = 0.18
export const BIRD_MAX_PATH_SCREEN_Y = 0.08

const BIRD_MIN_SCREEN_X = -0.65
const BIRD_MAX_SCREEN_X = 0.7
const MIN_DISTANCE = 70
const MAX_DISTANCE = 90
const REFERENCE_DISTANCE = 80
const MIN_SCALE = 0.6
const MAX_SCALE = 0.9
const MIN_PATH_SCREEN_X = 0.1
const MIN_PATH_SCREEN_Y = 0.04
const MIN_PERIOD_SECONDS = 70
const MAX_PERIOD_SECONDS = 120

const GLYPH_POINTS: ReadonlyArray<readonly [number, number, number]> = [
  [-1, -0.05, 1],
  [-0.5, 0.3, 0.5],
  [0, 0, 0],
  [0.5, 0.3, 0.5],
  [1, -0.05, 1],
]

interface BirdPlacement {
  center: SkyPoint
  pathX: number
  pathY: number
  speed: number
  phase: number
  scale: number
  appearStart: number
}

interface BirdArrays {
  positions: number[]
  wings: number[]
  centers: number[]
  paths: number[]
  birds: number[]
  indices: number[]
}

const createBirdPlacement = (rng: Rng, birdIndex: number): BirdPlacement => {
  const slot = (birdIndex + rng() * 0.5) / BIRD_COUNT
  const distance = lerp(MIN_DISTANCE, MAX_DISTANCE, rng())
  const center = getSkyPlanePoint(
    lerp(BIRD_MIN_SCREEN_X, BIRD_MAX_SCREEN_X, slot),
    lerp(BIRD_MIN_SCREEN_Y, BIRD_MAX_SCREEN_Y, rng()),
    distance,
  )
  const pathScreenX = lerp(MIN_PATH_SCREEN_X, BIRD_MAX_PATH_SCREEN_X, rng())
  const pathScreenY = lerp(MIN_PATH_SCREEN_Y, BIRD_MAX_PATH_SCREEN_Y, rng())
  const periodSeconds = lerp(MIN_PERIOD_SECONDS, MAX_PERIOD_SECONDS, rng())

  return {
    center,
    pathX: pathScreenX * getSkyUnitsPerScreenX(distance),
    pathY: pathScreenY * getSkyUnitsPerScreenY(distance),
    speed: TAU / periodSeconds,
    phase: rng() * TAU,
    scale: lerp(MIN_SCALE, MAX_SCALE, rng()) * (distance / REFERENCE_DISTANCE),
    appearStart: lerp(
      BIRD_APPEAR_WINDOW.start,
      BIRD_APPEAR_WINDOW.end - BIRD_FADE_DURATION,
      birdIndex / (BIRD_COUNT - 1),
    ),
  }
}

const addBirdVertices = (
  arrays: BirdArrays,
  placement: BirdPlacement,
): void => {
  const firstIndex = arrays.positions.length / 3

  GLYPH_POINTS.forEach(([glyphX, glyphY, wing], pointIndex) => {
    arrays.positions.push(glyphX, glyphY, 0)
    arrays.wings.push(wing)
    arrays.centers.push(...placement.center)
    arrays.paths.push(
      placement.pathX,
      placement.pathY,
      placement.speed,
      placement.phase,
    )
    arrays.birds.push(placement.scale, placement.appearStart)

    if (pointIndex > 0) {
      arrays.indices.push(firstIndex + pointIndex - 1, firstIndex + pointIndex)
    }
  })
}

export const createBirdsGeometry = (): BufferGeometry => {
  const rng = createSceneRng(BIRD_SEED_OFFSET)
  const arrays: BirdArrays = {
    positions: [],
    wings: [],
    centers: [],
    paths: [],
    birds: [],
    indices: [],
  }

  for (let birdIndex = 0; birdIndex < BIRD_COUNT; birdIndex += 1) {
    addBirdVertices(arrays, createBirdPlacement(rng, birdIndex))
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new Float32BufferAttribute(arrays.positions, 3),
  )
  geometry.setAttribute('aWing', new Float32BufferAttribute(arrays.wings, 1))
  geometry.setAttribute(
    'aCenter',
    new Float32BufferAttribute(arrays.centers, 3),
  )
  geometry.setAttribute('aPath', new Float32BufferAttribute(arrays.paths, 4))
  geometry.setAttribute('aBird', new Float32BufferAttribute(arrays.birds, 2))
  geometry.setIndex(arrays.indices)
  return geometry
}
