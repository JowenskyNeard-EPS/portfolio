'use client'

import { useEffect, useMemo } from 'react'

import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import {
  RIPPLE_MAX_RADIUS,
  createRippleGeometry,
} from '@/components/sections/hero/scene/rippleGeometry'
import {
  RIPPLE_FRAGMENT_SHADER,
  RIPPLE_VERTEX_SHADER,
} from '@/components/sections/hero/scene/rippleShader'
import type { SceneTimeUniform } from '@/types/scene'

const RIPPLE_OPACITY = 0.45
const RIPPLE_PERIOD = 7
const RIPPLE_MIN_RADIUS = 0.15
const RIPPLE_FLATTEN = 0.6

interface RippleRingsProps {
  color: Color
  timeUniform: SceneTimeUniform
}

export const RippleRings = ({ color, timeUniform }: RippleRingsProps) => {
  const geometry = useMemo(createRippleGeometry, [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: RIPPLE_VERTEX_SHADER,
        fragmentShader: RIPPLE_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uPeriod: { value: RIPPLE_PERIOD },
          uMinRadius: { value: RIPPLE_MIN_RADIUS },
          uMaxRadius: { value: RIPPLE_MAX_RADIUS },
          uFlatten: { value: RIPPLE_FLATTEN },
          uColor: { value: color },
          uOpacity: { value: RIPPLE_OPACITY },
        },
        transparent: true,
        depthWrite: false,
      }),
    [color, timeUniform],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  return (
    <lineSegments
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  )
}
