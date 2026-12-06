import { ShaderMaterial } from 'three'
import type { Color } from 'three'

import { REVEAL_GLSL } from '@/components/sections/hero/scene/revealGlsl'
import type { SceneDrawUniform } from '@/types/scene'

const REVEAL_LINE_VERTEX_SHADER = /* glsl */ `
  uniform float uDraw;

  attribute vec4 color;
  attribute float aReveal;

  varying float vAlpha;

  ${REVEAL_GLSL}

  void main() {
    vAlpha = color.a * getRevealFactor(aReveal, uDraw);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const REVEAL_LINE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`

export const createRevealLineMaterial = (
  color: Color,
  opacity: number,
  drawUniform: SceneDrawUniform,
): ShaderMaterial => {
  return new ShaderMaterial({
    vertexShader: REVEAL_LINE_VERTEX_SHADER,
    fragmentShader: REVEAL_LINE_FRAGMENT_SHADER,
    uniforms: {
      uDraw: drawUniform,
      uColor: { value: color },
      uOpacity: { value: opacity },
    },
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  })
}
