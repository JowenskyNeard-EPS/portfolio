import type { BufferGeometry } from 'three'

import { MOON_DRAW_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import { LineBuffer } from '@/components/sections/hero/scene/lineBuffer'
import {
  TAU,
  clamp,
  lerp,
} from '@/components/sections/hero/scene/sceneConstants'
import {
  MOON_DISTANCE,
  MOON_RADIUS,
  MOON_SCREEN_X,
  MOON_SCREEN_Y,
  getSkyPlanePoint,
} from '@/components/sections/hero/scene/skyLayout'
import type { MoonPhase } from '@/types/scene'

const OUTLINE_SEGMENTS = 72
const ARC_SEGMENTS = 32
const HATCH_RADIUS_FACTORS = [0.84, 0.68, 0.52]
const HATCH_LIT_MARGIN = 0.08
const MIN_VISIBLE_FRACTION = 0.03
const MAX_VISIBLE_FRACTION = 0.97
const LIT_FRACTION_RAMP = 6
const LIT_LIMB_ALPHA = 1
const DARK_LIMB_ALPHA = 0.22
const TERMINATOR_ALPHA = 0.75
const HATCH_ALPHA = 0.45

interface MoonFrame {
  buffer: LineBuffer
  centerX: number
  centerY: number
  centerZ: number
  litSide: 1 | -1
  terminatorScale: number
}

const getArcReveal = (frame: MoonFrame, arcAmount: number): number => {
  const sweepAmount =
    frame.litSide === 1 ? arcAmount * 0.5 : 0.5 + (1 - arcAmount) * 0.5

  return lerp(MOON_DRAW_WINDOW.start, MOON_DRAW_WINDOW.end, sweepAmount)
}

const addOutline = (frame: MoonFrame, litAlpha: number): void => {
  let previousIndex = -1

  for (let step = 0; step <= OUTLINE_SEGMENTS; step += 1) {
    const amount = step / OUTLINE_SEGMENTS
    const angle = amount * TAU
    const x = MOON_RADIUS * Math.sin(angle)
    const y = MOON_RADIUS * Math.cos(angle)
    const litness = clamp((frame.litSide * Math.sin(angle) + 0.1) / 0.2, 0, 1)
    const reveal = lerp(MOON_DRAW_WINDOW.start, MOON_DRAW_WINDOW.end, amount)
    const vertexIndex = frame.buffer.addVertex(
      frame.centerX + x,
      frame.centerY + y,
      frame.centerZ,
      lerp(DARK_LIMB_ALPHA, litAlpha, litness),
      reveal,
    )

    if (previousIndex >= 0) {
      frame.buffer.addSegment(previousIndex, vertexIndex)
    }

    previousIndex = vertexIndex
  }
}

const addTerminator = (frame: MoonFrame): void => {
  let previousIndex = -1

  for (let step = 0; step <= ARC_SEGMENTS; step += 1) {
    const amount = step / ARC_SEGMENTS
    const angle = amount * Math.PI
    const x =
      frame.litSide * MOON_RADIUS * Math.sin(angle) * frame.terminatorScale
    const y = MOON_RADIUS * Math.cos(angle)
    const vertexIndex = frame.buffer.addVertex(
      frame.centerX + x,
      frame.centerY + y,
      frame.centerZ,
      TERMINATOR_ALPHA,
      getArcReveal(frame, amount),
    )

    if (previousIndex >= 0) {
      frame.buffer.addSegment(previousIndex, vertexIndex)
    }

    previousIndex = vertexIndex
  }
}

const addHatchArc = (frame: MoonFrame, radiusFactor: number): void => {
  const radius = MOON_RADIUS * radiusFactor
  let previousIndex = -1

  for (let step = 0; step <= ARC_SEGMENTS; step += 1) {
    const amount = step / ARC_SEGMENTS
    const angle = amount * Math.PI
    const x = frame.litSide * radius * Math.sin(angle)
    const y = radius * Math.cos(angle)
    const terminatorX =
      Math.sqrt(Math.max(MOON_RADIUS * MOON_RADIUS - y * y, 0)) *
      frame.terminatorScale
    const isLit =
      frame.litSide * x >= terminatorX + HATCH_LIT_MARGIN * MOON_RADIUS

    if (!isLit) {
      previousIndex = -1
      continue
    }

    const vertexIndex = frame.buffer.addVertex(
      frame.centerX + x,
      frame.centerY + y,
      frame.centerZ,
      HATCH_ALPHA,
      getArcReveal(frame, amount),
    )

    if (previousIndex >= 0) {
      frame.buffer.addSegment(previousIndex, vertexIndex)
    }

    previousIndex = vertexIndex
  }
}

export const createMoonGeometry = (moonPhase: MoonPhase): BufferGeometry => {
  const [centerX, centerY, centerZ] = getSkyPlanePoint(
    MOON_SCREEN_X,
    MOON_SCREEN_Y,
    MOON_DISTANCE,
  )
  const frame: MoonFrame = {
    buffer: new LineBuffer(),
    centerX,
    centerY,
    centerZ,
    litSide: moonPhase.waxing ? 1 : -1,
    terminatorScale: Math.cos(moonPhase.phase * TAU),
  }
  const litAlpha = lerp(
    DARK_LIMB_ALPHA,
    LIT_LIMB_ALPHA,
    clamp(moonPhase.fraction * LIT_FRACTION_RAMP, 0, 1),
  )

  addOutline(frame, litAlpha)

  if (
    moonPhase.fraction > MIN_VISIBLE_FRACTION &&
    moonPhase.fraction < MAX_VISIBLE_FRACTION
  ) {
    addTerminator(frame)
  }

  HATCH_RADIUS_FACTORS.forEach((radiusFactor) => {
    addHatchArc(frame, radiusFactor)
  })

  return frame.buffer.toGeometry()
}
