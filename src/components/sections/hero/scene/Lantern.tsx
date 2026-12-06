'use client'

import { useEffect, useMemo, useRef } from 'react'
import type { RefObject } from 'react'

import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, ShaderMaterial } from 'three'
import type { Color, Group, LineSegments, Mesh } from 'three'

import {
  LANTERN_LOCAL_X,
  LANTERN_LOCAL_Y,
} from '@/components/sections/hero/scene/boatGeometry'
import {
  GLOW_FRAGMENT_SHADER,
  GLOW_VERTEX_SHADER,
  STREAK_FRAGMENT_SHADER,
  STREAK_VERTEX_SHADER,
} from '@/components/sections/hero/scene/lanternShader'
import {
  LANTERN_SEED_OFFSET,
  createSceneRng,
} from '@/components/sections/hero/scene/rng'
import {
  BOAT_SCALE,
  BOAT_Z,
  TAU,
  WATER_Y,
} from '@/components/sections/hero/scene/sceneConstants'
import { createStreakGeometry } from '@/components/sections/hero/scene/streakGeometry'
import type { SceneTimeUniform } from '@/types/scene'

const GLOW_SIZE = 0.9
const GLOW_OPACITY = 0.85
const GLOW_Z_OFFSET = 0.05
const GLOW_LOCAL_Y = LANTERN_LOCAL_Y * BOAT_SCALE
const STREAK_OPACITY = 0.55
const FLICKER_AMPLITUDE = 0.08
const GLOW_ARGS: [number, number] = [GLOW_SIZE, GLOW_SIZE]

interface LanternProps {
  boatRef: RefObject<Group>
  color: Color
  timeUniform: SceneTimeUniform
  isAnimated: boolean
}

export const Lantern = ({
  boatRef,
  color,
  timeUniform,
  isAnimated,
}: LanternProps) => {
  const glowRef = useRef<Mesh>(null)
  const streakRef = useRef<LineSegments>(null)
  const streakGeometry = useMemo(createStreakGeometry, [])
  const flickerAmplitude = isAnimated ? FLICKER_AMPLITUDE : 0
  const seed = useMemo(() => createSceneRng(LANTERN_SEED_OFFSET)() * TAU, [])
  const glowMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: GLOW_VERTEX_SHADER,
        fragmentShader: GLOW_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uSeed: { value: seed },
          uFlickerAmp: { value: 0 },
          uColor: { value: color },
          uOpacity: { value: GLOW_OPACITY },
        },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    [color, seed, timeUniform],
  )
  const streakMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: STREAK_VERTEX_SHADER,
        fragmentShader: STREAK_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uSeed: { value: seed },
          uFlickerAmp: { value: 0 },
          uColor: { value: color },
          uOpacity: { value: STREAK_OPACITY },
        },
        transparent: true,
        depthWrite: false,
      }),
    [color, seed, timeUniform],
  )

  useEffect(() => {
    glowMaterial.uniforms.uFlickerAmp.value = flickerAmplitude
    streakMaterial.uniforms.uFlickerAmp.value = flickerAmplitude
  }, [flickerAmplitude, glowMaterial, streakMaterial])

  useEffect(() => {
    return () => {
      streakGeometry.dispose()
      glowMaterial.dispose()
      streakMaterial.dispose()
    }
  }, [streakGeometry, glowMaterial, streakMaterial])

  useFrame(() => {
    const boat = boatRef.current
    const glow = glowRef.current
    const streak = streakRef.current

    if (!boat || !glow || !streak) {
      return
    }

    const lanternX = boat.position.x + boat.scale.x * LANTERN_LOCAL_X

    glow.position.set(
      lanternX,
      boat.position.y + GLOW_LOCAL_Y,
      BOAT_Z + GLOW_Z_OFFSET,
    )
    streak.position.x = lanternX
  })

  return (
    <>
      <mesh
        ref={glowRef}
        material={glowMaterial}
        position={[LANTERN_LOCAL_X, GLOW_LOCAL_Y, BOAT_Z + GLOW_Z_OFFSET]}
        scale={BOAT_SCALE}
        frustumCulled={false}
      >
        <planeGeometry args={GLOW_ARGS} />
      </mesh>
      <lineSegments
        ref={streakRef}
        geometry={streakGeometry}
        material={streakMaterial}
        position={[LANTERN_LOCAL_X, WATER_Y, BOAT_Z]}
        scale={BOAT_SCALE}
        frustumCulled={false}
      />
    </>
  )
}
