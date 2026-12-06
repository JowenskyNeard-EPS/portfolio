import { REVEAL_GLSL } from '@/components/sections/hero/scene/revealGlsl'

export const STARS_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDraw;
  uniform float uPixelRatio;

  attribute vec3 aStar;
  attribute float aReveal;

  varying float vAlpha;

  ${REVEAL_GLSL}

  void main() {
    float rate = 0.6 + 1.2 * fract(aStar.y * 3.17);
    float twinkle = 0.7 + 0.3 * sin(uTime * rate + aStar.y);

    vAlpha = aStar.z * twinkle * getRevealFactor(aReveal, uDraw);
    gl_PointSize = aStar.x * uPixelRatio;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const STARS_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
    float roundMask = 1.0 - smoothstep(0.3, 0.5, distanceFromCenter);

    gl_FragColor = vec4(uColor, vAlpha * uOpacity * roundMask);
    #include <colorspace_fragment>
  }
`
