'use client'

import { useEffect, useMemo } from 'react'

import { useFrame } from '@react-three/fiber'
import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import { createMossGeometry } from '@/components/sections/hero/scene/mossGeometry'
import {
  MOSS_FRAGMENT_SHADER,
  MOSS_VERTEX_SHADER,
} from '@/components/sections/hero/scene/mossShader'
import type { MossAnchor } from '@/types/scene'

const DEFAULT_WIND = 0.3
const MOSS_OPACITY = 0.6

interface MossProps {
  anchors: MossAnchor[]
  color: Color
  isAnimated: boolean
  wind?: number
}

export const Moss = ({
  anchors,
  color,
  isAnimated,
  wind = DEFAULT_WIND,
}: MossProps) => {
  const geometry = useMemo(() => createMossGeometry(anchors), [anchors])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: MOSS_VERTEX_SHADER,
        fragmentShader: MOSS_FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uWind: { value: DEFAULT_WIND },
          uColor: { value: color },
          uOpacity: { value: MOSS_OPACITY },
        },
        transparent: true,
        depthWrite: false,
      }),
    [color],
  )

  useEffect(() => {
    material.uniforms.uWind.value = wind
  }, [material, wind])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((state) => {
    if (!isAnimated) {
      return
    }

    material.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <lineSegments
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  )
}
