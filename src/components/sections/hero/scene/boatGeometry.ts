import type { BufferGeometry } from 'three'

import { LineBuffer } from '@/components/sections/hero/scene/lineBuffer'
import { lerp } from '@/components/sections/hero/scene/sceneConstants'

type Point = [number, number, number]

export const BOAT_HALF_LENGTH = 0.8

const HALF_BEAM = 0.24
const GUNWALE_Y = 0.16
const SHEER_LIFT = 0.15
const KEEL_Y = -0.14
const KEEL_CURVE = 0.7
const CURVE_SEGMENTS = 16
const FAR_RIM_ALPHA = 0.5
const STRAKE_ALPHA = 0.6
const STRAKE_DEPTH = 0.45
const STRAKE_BEAM = 0.85
const BENCH_U = -0.25
const BENCH_WIDTH = 0.08
const BENCH_DROP = 0.05
const OARLOCK_U = 0.15
const OARLOCK_RISE = 0.04
const OAR_TIP: Point = [-0.15, -0.02, 0.95]
const OAR_BLADE_START = 0.75
const OAR_BLADE_HALF_WIDTH = 0.04
const POST_HEIGHT = 0.3
const POST_INSET = 0.08
const LANTERN_DROP = 0.1
const WAKE_ALPHA = 1
const WAKE_SEGMENTS = 6
const WAKE_LENGTHS = [1.4, 1.7, 2]
const WAKE_SPREADS = [0.35, 0.6, 0.85]
const WAKE_SIDES = [1, -1]
const WAKE_SURFACE_LIFT = 0.005

const getGunwaleY = (u: number): number => GUNWALE_Y + SHEER_LIFT * u * u

export const LANTERN_LOCAL_X = BOAT_HALF_LENGTH - POST_INSET
export const LANTERN_LOCAL_Y = getGunwaleY(1) + POST_HEIGHT - LANTERN_DROP

const getHalfBeam = (u: number): number => {
  return HALF_BEAM * Math.sqrt(1 - u * u * u * u)
}

const getKeelY = (u: number): number => {
  const tipY = getGunwaleY(1)
  const bellyAmount = Math.pow(1 - u * u, KEEL_CURVE)
  return lerp(tipY, KEEL_Y, bellyAmount)
}

const getCurveU = (pointIndex: number): number => {
  return (pointIndex / CURVE_SEGMENTS) * 2 - 1
}

const addPolyline = (
  buffer: LineBuffer,
  points: Point[],
  alphas: number[],
): void => {
  let previousIndex = -1

  points.forEach((point, pointIndex) => {
    const vertexIndex = buffer.addVertex(
      point[0],
      point[1],
      point[2],
      alphas[pointIndex],
    )

    if (previousIndex >= 0) {
      buffer.addSegment(previousIndex, vertexIndex)
    }

    previousIndex = vertexIndex
  })
}

const addCurve = (
  buffer: LineBuffer,
  getPoint: (u: number) => Point,
  alpha: number,
): void => {
  const points: Point[] = []
  const alphas: number[] = []

  for (let pointIndex = 0; pointIndex <= CURVE_SEGMENTS; pointIndex += 1) {
    points.push(getPoint(getCurveU(pointIndex)))
    alphas.push(alpha)
  }

  addPolyline(buffer, points, alphas)
}

const addBench = (buffer: LineBuffer, u: number): void => {
  const x = u * BOAT_HALF_LENGTH
  const y = getGunwaleY(u) - BENCH_DROP
  const beam = getHalfBeam(u)

  addPolyline(buffer, [[x, y, beam], [x, y, -beam]], [1, FAR_RIM_ALPHA])
}

const addOar = (buffer: LineBuffer): void => {
  const oarlockX = OARLOCK_U * BOAT_HALF_LENGTH
  const oarlockY = getGunwaleY(OARLOCK_U) + OARLOCK_RISE
  const oarlockZ = getHalfBeam(OARLOCK_U)
  const bladeX = lerp(oarlockX, OAR_TIP[0], OAR_BLADE_START)
  const bladeY = lerp(oarlockY, OAR_TIP[1], OAR_BLADE_START)
  const bladeZ = lerp(oarlockZ, OAR_TIP[2], OAR_BLADE_START)

  addPolyline(
    buffer,
    [[oarlockX, oarlockY, oarlockZ], OAR_TIP],
    [1, 1],
  )
  addPolyline(
    buffer,
    [
      [bladeX + OAR_BLADE_HALF_WIDTH, bladeY, bladeZ],
      OAR_TIP,
      [bladeX - OAR_BLADE_HALF_WIDTH, bladeY, bladeZ],
      [bladeX + OAR_BLADE_HALF_WIDTH, bladeY, bladeZ],
    ],
    [1, 1, 1, 1],
  )
}

const addLanternPost = (buffer: LineBuffer): void => {
  const bowY = getGunwaleY(1)
  const topY = bowY + POST_HEIGHT

  addPolyline(
    buffer,
    [
      [BOAT_HALF_LENGTH, bowY, 0],
      [BOAT_HALF_LENGTH, topY, 0],
      [LANTERN_LOCAL_X, topY, 0],
      [LANTERN_LOCAL_X, topY - LANTERN_DROP * 0.5, 0],
    ],
    [1, 1, 1, 1],
  )
}

export const createBoatGeometry = (): BufferGeometry => {
  const buffer = new LineBuffer()

  addCurve(
    buffer,
    (u) => [u * BOAT_HALF_LENGTH, getGunwaleY(u), getHalfBeam(u)],
    1,
  )
  addCurve(
    buffer,
    (u) => [u * BOAT_HALF_LENGTH, getGunwaleY(u), -getHalfBeam(u)],
    FAR_RIM_ALPHA,
  )
  addCurve(buffer, (u) => [u * BOAT_HALF_LENGTH, getKeelY(u), 0], 1)
  addCurve(
    buffer,
    (u) => [
      u * BOAT_HALF_LENGTH,
      lerp(getGunwaleY(u), getKeelY(u), STRAKE_DEPTH),
      getHalfBeam(u) * STRAKE_BEAM,
    ],
    STRAKE_ALPHA,
  )
  addBench(buffer, BENCH_U)
  addBench(buffer, BENCH_U + BENCH_WIDTH)
  addOar(buffer)
  addLanternPost(buffer)

  return buffer.toGeometry()
}

export const createWakeGeometry = (): BufferGeometry => {
  const buffer = new LineBuffer()

  WAKE_LENGTHS.forEach((length, armIndex) => {
    const spread = WAKE_SPREADS[armIndex]

    WAKE_SIDES.forEach((side) => {
      const points: Point[] = []
      const alphas: number[] = []

      for (let pointIndex = 0; pointIndex <= WAKE_SEGMENTS; pointIndex += 1) {
        const amount = pointIndex / WAKE_SEGMENTS

        points.push([
          -BOAT_HALF_LENGTH - length * amount,
          WAKE_SURFACE_LIFT,
          side * spread * amount,
        ])
        alphas.push(WAKE_ALPHA * (1 - amount))
      }

      addPolyline(buffer, points, alphas)
    })
  })

  return buffer.toGeometry()
}
