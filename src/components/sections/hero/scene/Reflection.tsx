'use client'

import { useEffect, useMemo } from 'react'

import { ShaderMaterial } from 'three'
import type { BufferGeometry, Color } from 'three'

import { createMossReflectionMaterial } from '@/components/sections/hero/scene/mossMaterial'
import {
  REFLECTION_FRAGMENT_SHADER,
  REFLECTION_VERTEX_SHADER,
} from '@/components/sections/hero/scene/reflectionShader'
import { WATER_Y } from '@/components/sections/hero/scene/sceneConstants'
import type { SceneUniforms } from '@/types/scene'

const OAK_REFLECTION_OPACITY = 0.35
const OAK_REFLECTION_RENDER_ORDER = 1
const RIPPLE_AMPLITUDE = 0.025
const MIRROR_SCALE: [number, number, number] = [1, -1, 1]
const MIRROR_POSITION: [number, number, number] = [0, 2 * WATER_Y, 0]

interface ReflectionProps {
  oakGeometry: BufferGeometry
  mossGeometry: BufferGeometry
  mossMaterial: ShaderMaterial
  color: Color
  uniforms: SceneUniforms
}

export const Reflection = ({
  oakGeometry,
  mossGeometry,
  mossMaterial,
  color,
  uniforms,
}: ReflectionProps) => {
  const oakMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: REFLECTION_VERTEX_SHADER,
        fragmentShader: REFLECTION_FRAGMENT_SHADER,
        uniforms: {
          uTime: uniforms.time,
          uDraw: uniforms.draw,
          uColor: { value: color },
          uOpacity: { value: OAK_REFLECTION_OPACITY },
          uRippleAmp: { value: RIPPLE_AMPLITUDE },
        },
        transparent: true,
        depthWrite: false,
      }),
    [color, uniforms],
  )
  const mossReflectionMaterial = useMemo(
    () => createMossReflectionMaterial(mossMaterial),
    [mossMaterial],
  )

  useEffect(() => {
    return () => {
      oakMaterial.dispose()
    }
  }, [oakMaterial])

  useEffect(() => {
    return () => {
      mossReflectionMaterial.dispose()
    }
  }, [mossReflectionMaterial])

  return (
    <>
      <lineSegments
        geometry={oakGeometry}
        material={oakMaterial}
        renderOrder={OAK_REFLECTION_RENDER_ORDER}
        scale={MIRROR_SCALE}
        position={MIRROR_POSITION}
        frustumCulled={false}
      />
      <lineSegments
        geometry={mossGeometry}
        material={mossReflectionMaterial}
        scale={MIRROR_SCALE}
        position={MIRROR_POSITION}
        frustumCulled={false}
      />
    </>
  )
}
