export const RIPPLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPeriod;
  uniform float uMinRadius;
  uniform float uMaxRadius;
  uniform float uFlatten;

  attribute vec3 aCenter;
  attribute vec2 aRing;
  attribute float aDepthAlpha;

  varying float vAlpha;

  void main() {
    float progress = fract(uTime / uPeriod + aRing.x);
    float radius = mix(uMinRadius, uMaxRadius, progress) * aRing.y;

    vec3 point = aCenter;
    point.x += position.x * radius;
    point.z += position.z * radius * uFlatten;

    float fadeIn = smoothstep(0.0, 0.12, progress);
    vAlpha = aDepthAlpha * fadeIn * (1.0 - progress);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
  }
`

export const RIPPLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
