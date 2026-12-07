'use client'

import { useEffect, useMemo } from 'react'

import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import { createBirdsGeometry } from '@/components/sections/hero/scene/birdsGeometry'
import {
  BIRDS_FRAGMENT_SHADER,
  BIRDS_VERTEX_SHADER,
} from '@/components/sections/hero/scene/birdsShader'
import { BIRD_FADE_DURATION } from '@/components/sections/hero/scene/drawOnTimeline'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const BIRDS_OPACITY = 0.7
const BIRDS_FLAP_RATE = 4
const BIRDS_FLAP_AMOUNT = 0.4

interface BirdsProps {
  color: Color
  opacityScale: number
  timeUniform: SceneTimeUniform
  drawUniform: SceneDrawUniform
}

export const Birds = ({
  color,
  opacityScale,
  timeUniform,
  drawUniform,
}: BirdsProps) => {
  const geometry = useMemo(createBirdsGeometry, [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: BIRDS_VERTEX_SHADER,
        fragmentShader: BIRDS_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uDraw: drawUniform,
          uFlapRate: { value: BIRDS_FLAP_RATE },
          uFlapAmount: { value: BIRDS_FLAP_AMOUNT },
          uFadeDuration: { value: BIRD_FADE_DURATION },
          uColor: { value: color },
          uOpacity: { value: BIRDS_OPACITY * opacityScale },
        },
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [color, opacityScale, timeUniform, drawUniform],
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
    <lineSegments
      geometry={geometry}
      material={material}
      frustumCulled={false}
    />
  )
}
