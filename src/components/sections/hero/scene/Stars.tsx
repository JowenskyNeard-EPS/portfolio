'use client'

import { useEffect, useMemo } from 'react'

import { useThree } from '@react-three/fiber'
import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import { createStarsGeometry } from '@/components/sections/hero/scene/starsGeometry'
import {
  STARS_FRAGMENT_SHADER,
  STARS_VERTEX_SHADER,
} from '@/components/sections/hero/scene/starsShader'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const STARS_OPACITY = 0.9

interface StarsProps {
  color: Color
  brightness: number
  moonScreenX: number
  timeUniform: SceneTimeUniform
  drawUniform: SceneDrawUniform
}

export const Stars = ({
  color,
  brightness,
  moonScreenX,
  timeUniform,
  drawUniform,
}: StarsProps) => {
  const pixelRatio = useThree((state) => state.viewport.dpr)
  const geometry = useMemo(
    () => createStarsGeometry(moonScreenX),
    [moonScreenX],
  )
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: STARS_VERTEX_SHADER,
        fragmentShader: STARS_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uDraw: drawUniform,
          uPixelRatio: { value: pixelRatio },
          uColor: { value: color },
          uOpacity: { value: STARS_OPACITY * brightness },
        },
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [color, brightness, pixelRatio, timeUniform, drawUniform],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  useEffect(() => {
    return () => {
      material.dispose()
    }
  }, [material])

  return (
    <points geometry={geometry} material={material} frustumCulled={false} />
  )
}
