export const CLOUDS_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDraw;
  uniform float uFadeStart;
  uniform float uFadeEnd;
  uniform float uHalfSpan;
  uniform float uEdgeStart;

  attribute float aAlpha;
  attribute vec2 aWisp;

  varying float vAlpha;

  void main() {
    float travelled = aWisp.x + aWisp.y * uTime;
    float wrappedX = mod(travelled + uHalfSpan, uHalfSpan * 2.0) - uHalfSpan;
    float edgeFade = 1.0 - smoothstep(uEdgeStart, uHalfSpan, abs(wrappedX));
    float fadeIn = smoothstep(uFadeStart, uFadeEnd, uDraw);

    vec3 drifted = position;
    drifted.x += wrappedX - aWisp.x;

    vAlpha = aAlpha * edgeFade * fadeIn;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(drifted, 1.0);
  }
`

export const CLOUDS_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(uColor, vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`
