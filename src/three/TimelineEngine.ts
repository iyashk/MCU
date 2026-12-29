import * as THREE from 'three';
import {
  DUST_FRAG,
  DUST_VERT,
  GATE_FRAG,
  GATE_VERT,
  NODE_FRAG,
  NODE_VERT,
  STRAND_FRAG,
  STRAND_VERT,
  WORLD_FRAG,
  WORLD_VERT,
} from './shaders.ts';

/** lead = the Gateway, ride = the Journey, with gates and speed effects, ambient = a quiet backdrop */
export type StageMode = 'lead' | 'ride' | 'ambient';

/** Where the phase gates stand on the line. The two larger ones open and close the Multiverse Saga. */
const GATES: [t: number, scale: number][] = [
  [0.13, 1],
  [0.23, 1],
  [0.34, 1],
  [0.46, 1.4],
  [0.6, 1],
  [0.74, 1],
  [0.88, 1.4],
];

export interface EngineOptions {
  /** Fewer strands and particles, lower pixel ratio */
  low: boolean;
  /** Reduced motion: draw only when something changes, with no idle animation */
  still: boolean;
  /** How many films from the Infinity and Multiverse sagas become nodes */
  nodes: [infinity: number, multiverse: number];
}

/** Repeatable random numbers, so the timeline looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const UP = new THREE.Vector3(0, 1, 0);
const ADDITIVE = {
  transparent: true,
  depthWrite: false,
  depthTest: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendEquation: THREE.AddEquation,
} as const;

/**
 * The Sacred Timeline: a rope of strands that frays after the Infinity Saga and ends at two colliding worlds.
 * The camera travels along it as `progress` goes from 0 to 1.
 */
export class TimelineEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(48, 1, 0.1, 220);
  private path: THREE.CatmullRomCurve3;
  private worlds: THREE.Mesh[] = [];
  /** Shared by both worlds: faint on the horizon at first, full strength near the collision */
  private worldGain = { value: 0.3 };
  private uniforms = { uTime: { value: 0 }, uPulse: { value: -0.2 }, uScale: { value: 800 }, uGates: { value: 0 } };

  private progress = 0;
  private target = 0;
  private pointer = new THREE.Vector2();
  private pointerTarget = new THREE.Vector2();
  private frame = 0;
  private last = 0;
  private running = false;
  private ambient = false;
  private mode: StageMode = 'lead';
  /** Smoothed travel speed, in timeline lengths per second */
  private speed = 0;
  /** 1 just after a pulse is fired, then fades: makes that pulse outrun the idle one */
  private burst = 0;
  private fov = 48;
  private skip = false;
  private canvas: HTMLCanvasElement;
  private opts: EngineOptions;

  constructor(canvas: HTMLCanvasElement, opts: EngineOptions) {
    this.canvas = canvas;
    this.opts = opts;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !opts.low, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.low ? 1.25 : 1.75));
    this.renderer.setClearColor(0x000000, 0);

    this.path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(3, 1.2, -20),
      new THREE.Vector3(-3, -1, -42),
      new THREE.Vector3(-5, 1.6, -64),
      new THREE.Vector3(4, 0.4, -88),
      new THREE.Vector3(5, -1.4, -110),
      new THREE.Vector3(0, 0, -134),
    ]);

    this.buildStrands();
    this.buildNodes();
    this.buildDust();
    this.buildGates();
    this.buildWorlds();
    this.resize();
  }

  /** Position on the path plus an offset in the plane perpendicular to it. */
  private around(t: number, angle: number, radius: number): THREE.Vector3 {
    const at = Math.min(Math.max(t, 0), 1);
    const tangent = this.path.getTangentAt(at);
    const side = new THREE.Vector3().crossVectors(tangent, UP).normalize();
    const up = new THREE.Vector3().crossVectors(side, tangent);
    return this.path
      .getPointAt(at)
      .addScaledVector(side, Math.cos(angle) * radius)
      .addScaledVector(up, Math.sin(angle) * radius);
  }

  private material(vertexShader: string, fragmentShader: string) {
    return new THREE.ShaderMaterial({ ...ADDITIVE, vertexShader, fragmentShader, uniforms: this.uniforms });
  }

  private buildStrands() {
    const rnd = seeded(616);
    const pos: number[] = [];
    const ts: number[] = [];
    const seeds: number[] = [];
    const fades: number[] = [];
    const index: number[] = [];

    const addLine = (points: THREE.Vector3[], tAt: (k: number) => number, fadeAt: (k: number) => number, seed: number) => {
      const start = pos.length / 3;
      points.forEach((p, j) => {
        const k = j / (points.length - 1);
        pos.push(p.x, p.y, p.z);
        ts.push(tAt(k));
        fades.push(fadeAt(k));
        seeds.push(seed);
        if (j) index.push(start + j - 1, start + j);
      });
    };

    const strands = this.opts.low ? 16 : 34;
    const steps = this.opts.low ? 150 : 260;
    for (let i = 0; i < strands; i++) {
      const phase = rnd() * Math.PI * 2;
      const twist = (rnd() - 0.5) * 22;
      const radius = 0.08 + rnd() * 0.42;
      const spread = 2 + rnd() * 7;
      const points: THREE.Vector3[] = [];
      for (let j = 0; j < steps; j++) {
        const t = j / (steps - 1);
        // One tight rope until the timeline splinters, then it opens and closes in again on the collision.
        const fray = THREE.MathUtils.smoothstep(t, 0.44, 0.74) * (1 - THREE.MathUtils.smoothstep(t, 0.84, 1) * 0.8);
        points.push(this.around(t, phase + twist * t, radius * (1 + fray * spread)));
      }
      addLine(points, (k) => k, () => 1, rnd());
    }

    const branches = this.opts.low ? 22 : 56;
    for (let i = 0; i < branches; i++) {
      // Most branches appear after the split; a few early ones are pruned short.
      const late = rnd() > 0.25;
      const t0 = late ? 0.45 + rnd() * 0.42 : 0.05 + rnd() * 0.36;
      const length = late ? 0.08 + rnd() * 0.13 : 0.03 + rnd() * 0.03;
      const reach = late ? 5 + rnd() * 11 : 1.2 + rnd() * 1.6;
      const angle = rnd() * Math.PI * 2;
      const points: THREE.Vector3[] = [];
      for (let j = 0; j < 48; j++) {
        const k = j / 47;
        points.push(this.around(t0 + length * k, angle + k * 0.7, 0.2 + reach * k * k));
      }
      addLine(points, (k) => t0 + length * k, (k) => (1 - k) * 1.5, rnd());
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
    g.setAttribute('aFade', new THREE.Float32BufferAttribute(fades, 1));
    g.setIndex(index);
    const lines = new THREE.LineSegments(g, this.material(STRAND_VERT, STRAND_FRAG));
    lines.frustumCulled = false;
    this.scene.add(lines);
  }

  private buildNodes() {
    const [infinity, multiverse] = this.opts.nodes;
    const pos: number[] = [];
    const ts: number[] = [];
    const sizes: number[] = [];
    const add = (t: number, size: number) => {
      const p = this.path.getPointAt(t);
      pos.push(p.x, p.y, p.z);
      ts.push(t);
      sizes.push(size);
    };
    for (let i = 0; i < infinity; i++) add(0.04 + (i / Math.max(infinity - 1, 1)) * 0.4, i === infinity - 1 ? 2.6 : 1.5);
    for (let i = 0; i < multiverse; i++) add(0.48 + (i / Math.max(multiverse - 1, 1)) * 0.42, i === multiverse - 1 ? 2.8 : 1.5);

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1));
    g.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    const nodes = new THREE.Points(g, this.material(NODE_VERT, NODE_FRAG));
    nodes.frustumCulled = false;
    this.scene.add(nodes);
  }

  private buildDust() {
    const rnd = seeded(838);
    const count = this.opts.low ? 350 : 1400;
    const pos: number[] = [];
    const seeds: number[] = [];
    for (let i = 0; i < count; i++) {
      const p = this.around(rnd(), rnd() * Math.PI * 2, 2 + rnd() * 24);
      pos.push(p.x, p.y, p.z);
      seeds.push(rnd());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
    const dust = new THREE.Points(g, this.material(DUST_VERT, DUST_FRAG));
    dust.frustumCulled = false;
    this.scene.add(dust);
  }

  private buildGates() {
    const centre: number[] = [];
    const sides: number[] = [];
    const ups: number[] = [];
    const polar: number[] = [];
    const ts: number[] = [];
    const spins: number[] = [];

    for (const [t, scale] of GATES) {
      const c = this.path.getPointAt(t);
      const tangent = this.path.getTangentAt(t);
      const side = new THREE.Vector3().crossVectors(tangent, UP).normalize();
      const up = new THREE.Vector3().crossVectors(side, tangent);
      const add = (angle: number, radius: number, spin: number) => {
        centre.push(c.x, c.y, c.z);
        sides.push(side.x, side.y, side.z);
        ups.push(up.x, up.y, up.z);
        polar.push(angle, radius * scale);
        ts.push(t);
        spins.push(spin);
      };
      const arc = (radius: number, from: number, to: number, spin: number) => {
        const n = Math.ceil(((to - from) / (Math.PI * 2)) * 96);
        for (let i = 0; i < n; i++) {
          add(from + ((to - from) * i) / n, radius, spin);
          add(from + ((to - from) * (i + 1)) / n, radius, spin);
        }
      };
      const turn = Math.PI * 2;
      arc(5.2, 0, turn, 0.06);
      arc(5.32, 0, turn, 0.06);
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * turn;
        add(a, 5.42, 0.06);
        add(a, i % 5 ? 5.62 : 6, 0.06);
      }
      for (let i = 0; i < 12; i++) arc(4.8, (i / 12) * turn, ((i + 0.6) / 12) * turn, -0.16);
      for (let i = 0; i < 3; i++) arc(6.5, (i / 3) * turn, ((i + 0.55) / 3) * turn, 0.3);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(centre, 3));
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(sides, 3));
    g.setAttribute('aUp', new THREE.Float32BufferAttribute(ups, 3));
    g.setAttribute('aPolar', new THREE.Float32BufferAttribute(polar, 2));
    g.setAttribute('aT', new THREE.Float32BufferAttribute(ts, 1));
    g.setAttribute('aSpin', new THREE.Float32BufferAttribute(spins, 1));
    const gates = new THREE.LineSegments(g, this.material(GATE_VERT, GATE_FRAG));
    gates.frustumCulled = false;
    this.scene.add(gates);
  }

  private buildWorlds() {
    const geometry = new THREE.SphereGeometry(7, this.opts.low ? 40 : 72, this.opts.low ? 28 : 48);
    const make = (x: number, color: [number, number, number]) => {
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.ShaderMaterial({
          ...ADDITIVE,
          vertexShader: WORLD_VERT,
          fragmentShader: WORLD_FRAG,
          uniforms: {
            ...this.uniforms,
            uColor: { value: new THREE.Vector3(...color) },
            uGain: this.worldGain,
            uContact: { value: new THREE.Vector3(-Math.sign(x), 0, 0) },
          },
        }),
      );
      mesh.position.set(x, 0.5, -146);
      this.worlds.push(mesh);
      this.scene.add(mesh);
    };
    make(-7.6, [0.22, 0.74, 0.97]);
    make(7.6, [0.06, 0.73, 0.51]);
  }

  private place() {
    const p = this.progress;
    const t = 0.02 + p * 0.8;
    const settle = THREE.MathUtils.smoothstep(p, 0, 0.14);
    const at = this.path.getPointAt(t);
    const look = this.path.getPointAt(Math.min(t + 0.13, 1));
    // The opening shot stands back and to the side; the ride itself stays close to the line.
    this.camera.position.set(
      at.x + THREE.MathUtils.lerp(-7.5, 2.4, settle) + this.pointer.x * 1.1,
      at.y + THREE.MathUtils.lerp(4.2, 1.7, settle) + this.pointer.y * 0.7,
      at.z + THREE.MathUtils.lerp(11, 6, settle),
    );
    // Beside the headline on wide screens, below it on tall ones.
    const wide = this.camera.aspect > 1;
    // On the Journey the line keeps to the right, clear of the list.
    const aside = wide ? -8 * this.uniforms.uGates.value : 0;
    this.camera.lookAt(
      look.x + THREE.MathUtils.lerp(wide ? -9 : -1, aside, settle),
      look.y + THREE.MathUtils.lerp(wide ? 0 : 7, 0, settle),
      look.z,
    );
    this.camera.rotateZ(this.pointer.x * -0.015 + Math.sin(this.uniforms.uTime.value * 0.08) * 0.02 - Math.max(-0.12, Math.min(0.12, this.speed * 0.7)));
    // Scrolling fast widens the lens, which reads as acceleration.
    const fov = this.fov + Math.min(Math.abs(this.speed) * 80, 14);
    if (Math.abs(fov - this.camera.fov) > 0.01) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    this.worldGain.value = THREE.MathUtils.lerp(0.3, 1, THREE.MathUtils.smoothstep(p, 0.35, 0.8));
    const gap = 7.6 - THREE.MathUtils.smoothstep(p, 0.7, 1) * 0.55;
    this.worlds[0].position.x = -gap;
    this.worlds[1].position.x = gap;
  }

  private tick = (now: number) => {
    if (!this.running) return;
    this.frame = requestAnimationFrame(this.tick);
    // Behind other pages the scene is only a backdrop, so it runs at half rate.
    this.skip = !this.skip;
    if (this.ambient && this.skip) return;

    const dt = Math.min((now - this.last) / 1000, 0.1);
    this.last = now;
    const travelling = Math.abs(this.target - this.progress) > 0.0005 || this.burst > 0.05;
    if (this.ambient && this.opts.low && !travelling) return;

    this.uniforms.uTime.value += dt;
    this.uniforms.uPulse.value += dt * (0.17 + this.burst * 0.5);
    this.burst *= Math.exp(-dt * 1.1);
    if (this.uniforms.uPulse.value > 1.5) this.uniforms.uPulse.value = -0.2;
    const step = (this.target - this.progress) * (1 - Math.exp(-dt * (this.ambient ? 1.6 : 5)));
    this.progress += step;
    const riding = this.mode === 'ride';
    this.speed += ((riding && dt > 0 ? step / dt : 0) - this.speed) * (1 - Math.exp(-dt * 4));
    this.uniforms.uGates.value += ((riding ? 1 : 0) - this.uniforms.uGates.value) * (1 - Math.exp(-dt * 2.5));
    this.pointer.lerp(this.pointerTarget, 1 - Math.exp(-dt * 3));
    this.draw();
  };

  private draw() {
    this.place();
    this.renderer.render(this.scene, this.camera);
  }

  setProgress(p: number) {
    this.target = Math.min(Math.max(p, 0), 1);
    if (this.opts.still) {
      this.progress = this.target;
      this.draw();
    }
  }

  setMode(mode: StageMode) {
    this.mode = mode;
    // Phones keep the cheaper loop on the Journey too: it draws only while the camera is moving.
    this.ambient = mode === 'ambient' || (mode === 'ride' && this.opts.low);
    if (this.opts.still) {
      this.uniforms.uGates.value = mode === 'ride' ? 1 : 0;
      this.draw();
    }
  }

  /** A burst of light that runs ahead of the camera, lighting films and gates as it passes them. */
  pulse() {
    if (this.opts.still) return;
    this.uniforms.uPulse.value = 0.02 + this.progress * 0.8;
    this.burst = 1;
  }

  /** x and y from -1 to 1 */
  setPointer(x: number, y: number) {
    this.pointerTarget.set(x, y);
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.fov = w < h ? 62 : 48;
    this.camera.fov = this.fov;
    this.camera.updateProjectionMatrix();
    this.uniforms.uScale.value = h * this.renderer.getPixelRatio();
    this.draw();
  }

  start() {
    if (this.running) return;
    if (this.opts.still) {
      this.draw();
      return;
    }
    this.running = true;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  dispose() {
    this.running = false;
    cancelAnimationFrame(this.frame);
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Points) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    this.renderer.dispose();
  }
}
