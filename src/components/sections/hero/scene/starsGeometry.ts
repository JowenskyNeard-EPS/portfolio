import { BufferGeometry, Float32BufferAttribute } from 'three'

import { STAR_REVEAL_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import {
  STAR_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import type { Rng } from '@/components/sections/hero/scene/rng'
import {
  TAU,
  clamp,
  lerp,
} from '@/components/sections/hero/scene/sceneConstants'
import {
  getSkyDomePoint,
  isNearMoon,
} from '@/components/sections/hero/scene/skyLayout'
import type { SkyPoint } from '@/components/sections/hero/scene/skyLayout'

export const STAR_COUNT = 180
export const STAR_MIN_SCREEN_Y = 0.2

const STAR_DOME_RADIUS = 110
const STAR_MAX_SCREEN_X = 1
const STAR_MAX_SCREEN_Y = 0.98
const MIN_SIZE_PIXELS = 1
const MAX_SIZE_PIXELS = 2.2
const MIN_ALPHA = 0.35
const HORIZON_FADE_SPAN = 0.4
const HORIZON_MIN_FACTOR = 0.55

interface Star {
  position: SkyPoint
  size: number
  phase: number
  alpha: number
  reveal: number
}

const createStar = (rng: Rng, moonScreenX: number): Star | null => {
  const screenX = lerp(-STAR_MAX_SCREEN_X, STAR_MAX_SCREEN_X, rng())
  const screenY = lerp(STAR_MIN_SCREEN_Y, STAR_MAX_SCREEN_Y, rng())
  const sizeAmount = rng()
  const phase = rng() * TAU
  const alphaAmount = rng()
  const reveal = lerp(STAR_REVEAL_WINDOW.start, STAR_REVEAL_WINDOW.end, rng())

  if (isNearMoon(screenX, screenY, moonScreenX)) {
    return null
  }

  const horizonAmount = clamp(
    (screenY - STAR_MIN_SCREEN_Y) / HORIZON_FADE_SPAN,
    0,
    1,
  )

  return {
    position: getSkyDomePoint(screenX, screenY, STAR_DOME_RADIUS),
    size: lerp(MIN_SIZE_PIXELS, MAX_SIZE_PIXELS, sizeAmount * sizeAmount),
    phase,
    alpha:
      lerp(MIN_ALPHA, 1, alphaAmount) *
      lerp(HORIZON_MIN_FACTOR, 1, horizonAmount),
    reveal,
  }
}

export const createStarsGeometry = (moonScreenX: number): BufferGeometry => {
  const rng = createSceneRng(STAR_SEED_OFFSET)
  const positions: number[] = []
  const attributes: number[] = []
  const reveals: number[] = []

  while (reveals.length < STAR_COUNT) {
    const star = createStar(rng, moonScreenX)

    if (!star) {
      continue
    }

    positions.push(...star.position)
    attributes.push(star.size, star.phase, star.alpha)
    reveals.push(star.reveal)
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aStar', new Float32BufferAttribute(attributes, 3))
  geometry.setAttribute('aReveal', new Float32BufferAttribute(reveals, 1))
  return geometry
}
