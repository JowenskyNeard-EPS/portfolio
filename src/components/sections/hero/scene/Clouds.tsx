'use client'

import { useEffect, useMemo } from 'react'

import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import {
  CLOUD_EDGE_START,
  CLOUD_HALF_SPAN,
  createCloudsGeometry,
} from '@/components/sections/hero/scene/cloudsGeometry'
import {
  CLOUDS_FRAGMENT_SHADER,
  CLOUDS_VERTEX_SHADER,
} from '@/components/sections/hero/scene/cloudsShader'
import { CLOUD_FADE_WINDOW } from '@/components/sections/hero/scene/drawOnTimeline'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const CLOUDS_OPACITY = 0.3

interface CloudsProps {
  color: Color
  opacityScale: number
  timeUniform: SceneTimeUniform
  drawUniform: SceneDrawUniform
}

export const Clouds = ({
  color,
  opacityScale,
  timeUniform,
  drawUniform,
}: CloudsProps) => {
  const geometry = useMemo(createCloudsGeometry, [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: CLOUDS_VERTEX_SHADER,
        fragmentShader: CLOUDS_FRAGMENT_SHADER,
        uniforms: {
          uTime: timeUniform,
          uDraw: drawUniform,
          uFadeStart: { value: CLOUD_FADE_WINDOW.start },
          uFadeEnd: { value: CLOUD_FADE_WINDOW.end },
          uHalfSpan: { value: CLOUD_HALF_SPAN },
          uEdgeStart: { value: CLOUD_EDGE_START },
          uColor: { value: color },
          uOpacity: { value: CLOUDS_OPACITY * opacityScale },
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
