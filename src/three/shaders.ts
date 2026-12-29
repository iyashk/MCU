/**
 * GLSL for the timeline. Colours are written straight to the canvas in sRGB, so they match the CSS tokens.
 * `position`, `projectionMatrix` and the other built-ins are declared by THREE.ShaderMaterial.
 */

/** Saga colour along the timeline: archive cyan, Infinity gold, TVA amber, Doom emerald. */
const RAMP = /* glsl */ `
  vec3 ramp(float t) {
    vec3 cyan = vec3(0.220, 0.741, 0.973);
    vec3 gold = vec3(0.961, 0.620, 0.043);
    vec3 amber = vec3(0.976, 0.451, 0.086);
    vec3 doom = vec3(0.063, 0.725, 0.506);
    vec3 c = mix(cyan, gold, smoothstep(0.06, 0.20, t));
    c = mix(c, amber, smoothstep(0.44, 0.58, t));
    return mix(c, doom, smoothstep(0.76, 0.90, t));
  }
`;

export const STRAND_VERT = /* glsl */ `
  attribute float aT;
  attribute float aSeed;
  attribute float aFade;
  uniform float uTime;
  varying float vT;
  varying float vSeed;
  varying float vFade;
  varying float vDepth;
  void main() {
    vec3 p = position;
    float wild = smoothstep(0.42, 0.95, aT);
    float amp = 0.05 + wild * 0.35;
    p.x += sin(uTime * 0.5 + aT * 26.0 + aSeed * 40.0) * amp;
    p.y += cos(uTime * 0.4 + aT * 21.0 + aSeed * 63.0) * amp;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vT = aT;
    vSeed = aSeed;
    vFade = aFade;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const STRAND_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPulse;
  varying float vT;
  varying float vSeed;
  varying float vFade;
  varying float vDepth;
  ${RAMP}
  void main() {
    float flow = fract(vT * 5.0 - uTime * (0.05 + vSeed * 0.05) + vSeed * 7.0);
    float packet = smoothstep(0.90, 1.0, flow);
    float wave = exp(-pow((vT - uPulse) * 26.0, 2.0));
    float fog = (1.0 - smoothstep(12.0, 95.0, vDepth)) * smoothstep(0.4, 3.0, vDepth);
    float a = (0.16 + vSeed * 0.18 + packet * 0.55 + wave * 0.7) * vFade * fog;
    vec3 c = mix(ramp(vT), vec3(1.0), packet * 0.35 + wave * 0.35);
    gl_FragColor = vec4(c * a, a);
  }
`;

export const NODE_VERT = /* glsl */ `
  attribute float aT;
  attribute float aSize;
  uniform float uTime;
  uniform float uPulse;
  uniform float uScale;
  varying float vT;
  varying float vGlow;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float wave = exp(-pow((aT - uPulse) * 22.0, 2.0));
    float breathe = 0.9 + 0.1 * sin(uTime * 1.4 + aT * 60.0);
    vT = aT;
    vGlow = (1.0 - smoothstep(10.0, 95.0, -mv.z)) * (0.75 + wave * 0.6);
    gl_PointSize = min(aSize * breathe * (1.0 + wave * 0.9) * uScale / max(-mv.z, 0.5), 150.0);
    gl_Position = projectionMatrix * mv;
  }
`;

export const NODE_FRAG = /* glsl */ `
  precision highp float;
  varying float vT;
  varying float vGlow;
  ${RAMP}
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float core = (1.0 - smoothstep(0.08, 0.16, d));
    float ring = (1.0 - smoothstep(0.0, 0.05, abs(d - 0.36))) * 0.7;
    float halo = pow(1.0 - d, 3.0) * 0.5;
    float a = clamp((core + ring + halo) * vGlow, 0.0, 1.0);
    vec3 c = mix(ramp(vT), vec3(1.0), core * 0.8);
    gl_FragColor = vec4(c * a, a);
  }
`;

export const DUST_VERT = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uScale;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.12 + aSeed * 50.0) * 0.8;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vA = (1.0 - smoothstep(8.0, 80.0, -mv.z)) * (0.12 + aSeed * 0.4);
    gl_PointSize = min((0.05 + aSeed * 0.07) * uScale / max(-mv.z, 0.5), 7.0);
    gl_Position = projectionMatrix * mv;
  }
`;

export const DUST_FRAG = /* glsl */ `
  precision highp float;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = (1.0 - smoothstep(0.0, 1.0, d)) * vA;
    gl_FragColor = vec4(vec3(0.72, 0.82, 0.95) * a, a);
  }
`;

/** Rings the camera flies through between phases. Each part turns at its own speed around the line. */
export const GATE_VERT = /* glsl */ `
  attribute vec3 aSide;
  attribute vec3 aUp;
  attribute vec2 aPolar;
  attribute float aT;
  attribute float aSpin;
  uniform float uTime;
  uniform float uPulse;
  varying float vT;
  varying float vA;
  varying float vWave;
  void main() {
    float wave = exp(-pow((aT - uPulse) * 16.0, 2.0));
    float angle = aPolar.x + uTime * aSpin;
    float r = aPolar.y * (1.0 + wave * 0.14);
    vec3 p = position + aSide * cos(angle) * r + aUp * sin(angle) * r;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float d = -mv.z;
    vT = aT;
    vWave = wave;
    vA = (1.0 - smoothstep(14.0, 62.0, d)) * smoothstep(0.8, 5.0, d);
    gl_Position = projectionMatrix * mv;
  }
`;

export const GATE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uGates;
  varying float vT;
  varying float vA;
  varying float vWave;
  ${RAMP}
  void main() {
    float a = clamp(vA * (0.55 + vWave), 0.0, 1.0) * uGates;
    vec3 c = mix(ramp(vT), vec3(1.0), clamp(vWave * 0.6, 0.0, 1.0));
    gl_FragColor = vec4(c * a, a);
  }
`;

/** Two worlds about to touch: the incursion waiting at the end of the line. */
export const WORLD_VERT = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vView;
  varying vec3 vLocal;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vLocal = normalize(position);
    gl_Position = projectionMatrix * mv;
  }
`;

export const WORLD_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uColor;
  uniform vec3 uContact;
  uniform float uGain;
  varying vec3 vNormalV;
  varying vec3 vView;
  varying vec3 vLocal;
  void main() {
    float rim = pow(1.0 - max(dot(vNormalV, vView), 0.0), 2.6);
    float lat = asin(clamp(vLocal.y, -1.0, 1.0));
    float lon = atan(vLocal.z, vLocal.x) + uTime * 0.03;
    float grid = max(
      smoothstep(0.965, 1.0, abs(cos(lat * 9.0))),
      smoothstep(0.975, 1.0, abs(cos(lon * 9.0)))
    ) * 0.10;
    float facing = max(dot(vLocal, normalize(uContact)), 0.0);
    float beat = 0.65 + 0.35 * sin(uTime * 1.6) + exp(-pow((uPulse - 1.0) * 8.0, 2.0));
    float scar = pow(facing, 7.0) * beat;
    vec3 c = uColor * (rim * 0.95 + grid) + mix(uColor, vec3(1.0), 0.4) * scar;
    float a = clamp(rim * 0.9 + grid + scar, 0.0, 1.0);
    gl_FragColor = vec4(c * 0.9, a) * uGain;
  }
`;
