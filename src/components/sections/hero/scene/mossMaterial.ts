import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import {
  MOSS_FRAGMENT_SHADER,
  MOSS_VERTEX_SHADER,
} from '@/components/sections/hero/scene/mossShader'
import type { SceneDrawUniform, SceneTimeUniform } from '@/types/scene'

const MOSS_WIND = 0.3
const MOSS_OPACITY = 0.6
const MOSS_REFLECTION_OPACITY = 0.2

export const createMossMaterial = (
  color: Color,
  timeUniform: SceneTimeUniform,
  drawUniform: SceneDrawUniform,
): ShaderMaterial => {
  return new ShaderMaterial({
    vertexShader: MOSS_VERTEX_SHADER,
    fragmentShader: MOSS_FRAGMENT_SHADER,
    uniforms: {
      uTime: timeUniform,
      uDraw: drawUniform,
      uWind: { value: MOSS_WIND },
      uColor: { value: color },
      uOpacity: { value: MOSS_OPACITY },
    },
    transparent: true,
    depthWrite: false,
  })
}

export const createMossReflectionMaterial = (
  source: ShaderMaterial,
): ShaderMaterial => {
  const material = source.clone()

  material.defines = { IS_REFLECTION: '' }
  material.uniforms.uTime = source.uniforms.uTime
  material.uniforms.uWind = source.uniforms.uWind
  material.uniforms.uDraw = source.uniforms.uDraw
  material.uniforms.uOpacity.value = MOSS_REFLECTION_OPACITY
  return material
}
