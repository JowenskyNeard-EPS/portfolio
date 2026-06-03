uniform float uTime;
uniform float uProgress;
uniform float uFormation;
uniform int uShapeMode;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform sampler2D uRevealTexture;

varying vec2 vUv;

float arrowMask(vec2 st) {
  float shaft = 1.0 - smoothstep(0.02, 0.05, abs(st.x));
  float head = 1.0 - smoothstep(0.0, 0.08, length(st - vec2(0.0, 0.22)));
  float tip = smoothstep(0.18, 0.24, st.y);
  return max(shaft * tip, head * tip);
}

float initialsMask(vec2 st) {
  float jStem = 1.0 - smoothstep(0.02, 0.05, abs(st.x + 0.12));
  jStem *= smoothstep(-0.2, 0.18, st.y);
  float jHook = 1.0 - smoothstep(0.04, 0.08, length(st - vec2(-0.08, -0.12)));
  float nLeft = 1.0 - smoothstep(0.02, 0.05, abs(st.x - 0.1));
  nLeft *= smoothstep(-0.2, 0.2, st.y);
  float nDiag = 1.0 - smoothstep(0.02, 0.05, abs(st.x - st.y * 0.55));
  float nRight = 1.0 - smoothstep(0.02, 0.05, abs(st.x - 0.22));
  nRight *= smoothstep(-0.2, 0.2, st.y);
  return max(max(jStem, jHook), max(nLeft, max(nDiag, nRight)));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  vec2 st = (uv - 0.5) * aspect;

  float noise = snoise(vec3(st * 2.5, uTime * 0.12));
  float grain = snoise(vec3(st * 8.0, uTime * 0.2)) * 0.35;
  float field = noise * 0.5 + grain;

  float reveal = smoothstep(0.0, 1.0, uProgress);
  float legibility = smoothstep(0.55, 0.92, uProgress);
  field *= mix(0.15, 1.0, legibility);

  vec2 mouseUv = uMouse * aspect - (aspect - 1.0) * 0.5;
  float lightDist = distance(st, mouseUv - vec2(0.5) * aspect + vec2(0.25));
  float light = 1.0 - smoothstep(0.0, 0.65, lightDist);
  float radial = light * reveal * 0.35;

  float shapeMask = uShapeMode == 0 ? arrowMask(st * 1.4) : initialsMask(st * 1.35);
  field = mix(field, shapeMask * 1.4, uFormation * 0.85);

  vec3 voidColor = vec3(0.0196, 0.0196, 0.0196);
  vec3 ink = vec3(0.039, 0.039, 0.039);
  vec3 signal = vec3(0.12, 0.12, 0.11);
  vec3 accent = vec3(0.784, 1.0, 0.0);

  vec3 color = mix(voidColor, ink + signal * field + radial, reveal);
  color = mix(color, color + accent * shapeMask * 0.25, uFormation);

  vec4 revealSample = texture2D(uRevealTexture, vUv);
  float hiddenReveal = revealSample.r * light * reveal * 0.12;
  color += vec3(hiddenReveal);

  gl_FragColor = vec4(color, 1.0);
}
