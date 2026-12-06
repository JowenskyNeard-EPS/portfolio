import { WATER_GLSL } from '@/components/sections/hero/scene/waterGlsl'

export const MOSS_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWind;

  attribute float aPhase;
  attribute float aHang;
  attribute float aTip;
  attribute float aDepthAlpha;

  varying float vAlpha;

  #ifdef IS_REFLECTION
  ${WATER_GLSL}
  #endif

  void main() {
    float slowSway = sin(uTime * 0.9 + aPhase);
    float fastSway = sin(uTime * 1.7 + aPhase * 1.9);
    float sway = (slowSway * 0.7 + fastSway * 0.3) * uWind * 0.14 * aHang;

    vec3 swayed = position;
    swayed.x += sway;
    swayed.z += sway * 0.35;

    vAlpha = aDepthAlpha * (1.0 - aTip * 0.9);

    #ifdef IS_REFLECTION
    float depthBelowWater = max(swayed.y - WATER_Y, 0.0);
    vAlpha *= getDepthFade(depthBelowWater) * getWaterMask(swayed.x, swayed.z);
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4(swayed, 1.0);
  }
`

export const MOSS_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
