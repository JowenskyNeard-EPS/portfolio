'use client'

import { useEffect, useMemo, useRef } from 'react'
import type { RefObject } from 'react'

import { useFrame } from '@react-three/fiber'
import type { Group, LineBasicMaterial } from 'three'

import {
  BOAT_HALF_LENGTH,
  createBoatGeometry,
  createWakeGeometry,
} from '@/components/sections/hero/scene/boatGeometry'
import { BOAT_APPEAR_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import type { SceneColors } from '@/components/sections/hero/scene/sceneColors'
import {
  BOAT_SCALE,
  BOAT_Z,
  smoothstep,
} from '@/components/sections/hero/scene/sceneConstants'
import { getWaterHalfWidth } from '@/components/sections/hero/scene/terrainGeometry'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const CROSSING_SECONDS = 80
const BANK_MARGIN = 0.5
const BOAT_AMPLITUDE =
  getWaterHalfWidth(BOAT_Z) - BOAT_HALF_LENGTH * BOAT_SCALE - BANK_MARGIN
const PARKED_PHASE = Math.PI * 0.6
const BOAT_OMEGA = Math.PI / CROSSING_SECONDS
const BOB_AMPLITUDE = 0.025
const BOB_SPEED = 1.1
const ROLL_AMPLITUDE = 0.035
const ROLL_SPEED = 0.8
const ROLL_PHASE = 1.3
const HULL_OPACITY = 0.9
const WAKE_OPACITY = 0.5
const BOAT_POSITION: [number, number, number] = [0, 0, BOAT_Z]
const BOAT_APPEAR_SECONDS = BOAT_APPEAR_WINDOW.end - BOAT_APPEAR_WINDOW.start

interface BoatProps {
  groupRef: RefObject<Group>
  colors: SceneColors
  timeUniform: SceneTimeUniform
  drawUniform: SceneDrawUniform
  isAnimated: boolean
}

export const Boat = ({
  groupRef,
  colors,
  timeUniform,
  drawUniform,
  isAnimated,
}: BoatProps) => {
  const hullMaterialRef = useRef<LineBasicMaterial>(null)
  const wakeMaterialRef = useRef<LineBasicMaterial>(null)
  const hullGeometry = useMemo(createBoatGeometry, [])
  const wakeGeometry = useMemo(createWakeGeometry, [])

  useEffect(() => {
    return () => {
      hullGeometry.dispose()
      wakeGeometry.dispose()
    }
  }, [hullGeometry, wakeGeometry])

  useFrame(() => {
    const boat = groupRef.current
    const hullMaterial = hullMaterialRef.current
    const wakeMaterial = wakeMaterialRef.current

    if (!boat || !hullMaterial || !wakeMaterial) {
      return
    }

    const time = timeUniform.value
    const phase = isAnimated ? time * BOAT_OMEGA : PARKED_PHASE
    const heading = Math.cos(phase)

    boat.position.x = BOAT_AMPLITUDE * Math.sin(phase)
    boat.position.y = BOB_AMPLITUDE * Math.sin(time * BOB_SPEED)
    boat.rotation.z = ROLL_AMPLITUDE * Math.sin(time * ROLL_SPEED + ROLL_PHASE)
    boat.scale.x = heading >= 0 ? BOAT_SCALE : -BOAT_SCALE

    const appearAmount = smoothstep(
      (drawUniform.value - BOAT_APPEAR_WINDOW.start) / BOAT_APPEAR_SECONDS,
    )

    hullMaterial.opacity = HULL_OPACITY * appearAmount
    wakeMaterial.opacity = WAKE_OPACITY * Math.abs(heading) * appearAmount
  })

  return (
    <group ref={groupRef} position={BOAT_POSITION} scale={BOAT_SCALE}>
      <lineSegments geometry={hullGeometry} frustumCulled={false}>
        <lineBasicMaterial
          ref={hullMaterialRef}
          color={colors.paper}
          vertexColors
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
      <lineSegments
        geometry={wakeGeometry}
        visible={isAnimated}
        frustumCulled={false}
      >
        <lineBasicMaterial
          ref={wakeMaterialRef}
          color={colors.mist}
          vertexColors
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
    </group>
  )
}
