'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// ─── GLSL SHADERS ────────────────────────────────────────────────────────────

const PARTICLE_VERT = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3  aColor;

  varying float vAlpha;
  varying vec3  vColor;

  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float pointSize = aSize * uPixelRatio * (350.0 / -mvPosition.z);
    gl_PointSize = clamp(pointSize, 0.5, 18.0);
    gl_Position  = projectionMatrix * mvPosition;
    vAlpha = aAlpha;
    vColor = aColor;
  }
`;

const PARTICLE_FRAG = `
  varying float vAlpha;
  varying vec3  vColor;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    float core  = 1.0 - dist * 2.0;
    core = pow(core, 2.8);
    float glow  = exp(-dist * 7.0) * 0.5;
    vec3  col   = vColor * (1.0 + glow * 2.5);

    gl_FragColor = vec4(col, vAlpha * core);
  }
`;

const FLOOR_VERT = `
  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    vUv   = uv;
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLOOR_FRAG = `
  varying vec2 vUv;
  varying vec3 vWorld;

  uniform float uTime;

  void main() {
    vec2  g     = abs(fract(vWorld.xz * 0.4) - 0.5) / fwidth(vWorld.xz * 0.4);
    float line  = min(g.x, g.y);
    float grid  = 1.0 - min(line, 1.0);
    float fade  = 1.0 - smoothstep(4.0, 22.0, length(vWorld.xz));
    float pulse = sin(length(vWorld.xz) * 0.4 - uTime * 1.8) * 0.12 + 0.88;

    vec3  blueViolet = mix(
      vec3(0.0, 0.25, 1.0),
      vec3(0.5, 0.1, 1.0),
      sin(length(vWorld.xz) * 0.25 - uTime) * 0.5 + 0.5
    );

    float alpha = grid * fade * pulse * 0.45;
    gl_FragColor = vec4(blueViolet, alpha);
  }
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const PARTICLES_PER_AGENT = 3200;
const AMBIENT_COUNT       = 9000;

function buildHumanoid(count: number): {
  pos: Float32Array;
  col: Float32Array;
  sizes: Float32Array;
} {
  const pos   = new Float32Array(count * 3);
  const col   = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r = Math.random();
    let x = 0, y = 0, z = 0;

    if (r < 0.08) {
      // Head — sphere
      const theta  = Math.random() * Math.PI * 2;
      const phi    = Math.acos(2 * Math.random() - 1);
      const radius = 0.19 * Math.cbrt(Math.random());
      x = radius * Math.sin(phi) * Math.cos(theta);
      y = 1.78 + radius * Math.cos(phi);
      z = radius * Math.sin(phi) * Math.sin(theta);
    } else if (r < 0.30) {
      // Torso
      x = (Math.random() - 0.5) * 0.54;
      y = 0.88 + Math.random() * 0.78;
      z = (Math.random() - 0.5) * 0.26;
    } else if (r < 0.44) {
      // Left arm
      const t = Math.random();
      x = -(0.33 + t * 0.38);
      y = 1.56 - t * 0.72;
      z = (Math.random() - 0.5) * 0.12;
    } else if (r < 0.58) {
      // Right arm
      const t = Math.random();
      x = 0.33 + t * 0.38;
      y = 1.56 - t * 0.72;
      z = (Math.random() - 0.5) * 0.12;
    } else if (r < 0.78) {
      // Left leg
      const t = Math.random();
      x = -(0.13 + t * 0.07);
      y = 0.88 - t * 0.88;
      z = (Math.random() - 0.5) * 0.14;
    } else {
      // Right leg
      const t = Math.random();
      x = 0.13 + t * 0.07;
      y = 0.88 - t * 0.88;
      z = (Math.random() - 0.5) * 0.14;
    }

    pos[i * 3]     = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;

    const h = (y + 0.1) / 2.1; // 0→1
    col[i * 3]     = 0.05 + h * 0.45;
    col[i * 3 + 1] = 0.10 + h * 0.25;
    col[i * 3 + 2] = 0.80 + Math.random() * 0.20;

    sizes[i] = 0.4 + Math.random() * 1.6;
  }

  return { pos, col, sizes };
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

interface Props {
  onLoad?: () => void;
}

export default function WebGLScene({ onLoad }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    // Guard: skip if WebGL is unavailable
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) {
      console.warn('WebGL not available — skipping 3D scene');
      onLoad?.();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000408, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    el.appendChild(renderer.domElement);

    // ── Scene / Camera ────────────────────────────────────────
    const scene  = new THREE.Scene();
    scene.fog    = new THREE.FogExp2(0x000408, 0.028);

    const camera = new THREE.PerspectiveCamera(60, el.clientWidth / el.clientHeight, 0.1, 200);
    camera.position.set(0, 2.8, 13);
    camera.lookAt(0, 1.2, 0);

    // ── Smooth mouse ──────────────────────────────────────────
    const mouse  = { tx: 0, ty: 0, cx: 0, cy: 0 };
    const onMouse = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    // ── Agents ────────────────────────────────────────────────
    type AgentRecord = {
      group:     THREE.Group;
      pts:       THREE.Points;
      matUni:    THREE.ShaderMaterial;
      origPos:   Float32Array;
      dissolveV: Float32Array;
    };

    const agentDefs = [
      { ox: -2.6, startZ: 24, speed: 0.36 },
      { ox:  0.0, startZ: 30, speed: 0.30 },
      { ox:  2.6, startZ: 20, speed: 0.40 },
    ];

    const agents: AgentRecord[] = agentDefs.map((def, idx) => {
      const { pos, col, sizes } = buildHumanoid(PARTICLES_PER_AGENT);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3));
      geo.setAttribute('aColor',   new THREE.BufferAttribute(col, 3));
      geo.setAttribute('aSize',    new THREE.BufferAttribute(sizes, 1));
      geo.setAttribute('aAlpha',   new THREE.BufferAttribute(new Float32Array(PARTICLES_PER_AGENT).fill(1), 1));

      const mat = new THREE.ShaderMaterial({
        vertexShader:   PARTICLE_VERT,
        fragmentShader: PARTICLE_FRAG,
        transparent:    true,
        depthWrite:     false,
        blending:       THREE.AdditiveBlending,
        uniforms: {
          uTime:       { value: 0 },
          uPixelRatio: { value: renderer.getPixelRatio() },
        },
      });

      const pts = new THREE.Points(geo, mat);
      const scale = 1.0 + idx * 0.05;
      pts.scale.setScalar(scale);

      const group = new THREE.Group();
      group.position.set(def.ox, 0, def.startZ);
      group.add(pts);
      scene.add(group);

      // Dissolve velocities — pre-baked
      const dissolveV = new Float32Array(PARTICLES_PER_AGENT * 3);
      for (let i = 0; i < PARTICLES_PER_AGENT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const elev  = (Math.random() - 0.5) * Math.PI;
        const spd   = 2 + Math.random() * 6;
        dissolveV[i * 3]     = Math.cos(elev) * Math.cos(angle) * spd;
        dissolveV[i * 3 + 1] = Math.sin(elev) * spd + 2.5;
        dissolveV[i * 3 + 2] = Math.cos(elev) * Math.sin(angle) * spd;
      }

      return { group, pts, matUni: mat, origPos: pos.slice(), dissolveV };
    });

    // ── Ambient particles ─────────────────────────────────────
    const ambPos   = new Float32Array(AMBIENT_COUNT * 3);
    const ambCol   = new Float32Array(AMBIENT_COUNT * 3);
    const ambSizes = new Float32Array(AMBIENT_COUNT);
    const ambAlpha = new Float32Array(AMBIENT_COUNT);

    for (let i = 0; i < AMBIENT_COUNT; i++) {
      ambPos[i*3]   = (Math.random() - 0.5) * 50;
      ambPos[i*3+1] = Math.random() * 12;
      ambPos[i*3+2] = (Math.random() - 0.5) * 50;

      const isBlue = Math.random() > 0.38;
      if (isBlue) {
        ambCol[i*3]   = 0.04;
        ambCol[i*3+1] = 0.12 + Math.random() * 0.15;
        ambCol[i*3+2] = 0.80 + Math.random() * 0.20;
      } else {
        ambCol[i*3]   = 0.35 + Math.random() * 0.25;
        ambCol[i*3+1] = 0.04;
        ambCol[i*3+2] = 0.80 + Math.random() * 0.20;
      }

      ambSizes[i] = 0.25 + Math.random() * 0.8;
      ambAlpha[i] = 0.08 + Math.random() * 0.45;
    }

    const ambGeo = new THREE.BufferGeometry();
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
    ambGeo.setAttribute('aColor',   new THREE.BufferAttribute(ambCol, 3));
    ambGeo.setAttribute('aSize',    new THREE.BufferAttribute(ambSizes, 1));
    ambGeo.setAttribute('aAlpha',   new THREE.BufferAttribute(ambAlpha, 1));

    const ambMat = new THREE.ShaderMaterial({
      vertexShader:   PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent:    true,
      depthWrite:     false,
      blending:       THREE.AdditiveBlending,
      uniforms: {
        uTime:       { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
    });

    scene.add(new THREE.Points(ambGeo, ambMat));

    // ── Neural connection lines ───────────────────────────────
    // A sparse web of glowing lines threading between particles
    const buildNeuralLines = (basePos: Float32Array, count = 200): THREE.LineSegments => {
      const positions: number[] = [];
      const nPts = basePos.length / 3;

      for (let i = 0; i < count; i++) {
        const a = Math.floor(Math.random() * nPts);
        const b = Math.floor(Math.random() * nPts);
        positions.push(
          basePos[a*3], basePos[a*3+1], basePos[a*3+2],
          basePos[b*3], basePos[b*3+1], basePos[b*3+2]
        );
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

      const mat = new THREE.LineBasicMaterial({
        color:       0x2244ff,
        transparent: true,
        opacity:     0.18,
        blending:    THREE.AdditiveBlending,
        depthWrite:  false,
      });

      return new THREE.LineSegments(geo, mat);
    };

    agents.forEach(({ group, origPos }) => {
      group.add(buildNeuralLines(origPos));
    });

    // ── Floor grid ────────────────────────────────────────────
    const floorGeo = new THREE.PlaneGeometry(90, 90);
    const floorMat = new THREE.ShaderMaterial({
      vertexShader:   FLOOR_VERT,
      fragmentShader: FLOOR_FRAG,
      transparent:    true,
      depthWrite:     false,
      side:           THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    scene.add(floor);

    // ── Lights ────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x001133, 0.4));

    const blueLight   = new THREE.PointLight(0x0066ff, 4, 22);
    blueLight.position.set(-4, 5, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8800ff, 4, 22);
    violetLight.position.set(4, 5, 4);
    scene.add(violetLight);

    const rimLight = new THREE.DirectionalLight(0x0033aa, 1.2);
    rimLight.position.set(0, 10, -5);
    scene.add(rimLight);

    // ── Scroll dissolve ───────────────────────────────────────
    let dissolveProgress = 0;
    const st = ScrollTrigger.create({
      trigger:  document.documentElement,
      start:    'top top',
      end:      '22% top',
      onUpdate: (self) => { dissolveProgress = self.progress; },
    });

    // ── GSAP agent walk animation ─────────────────────────────
    agents.forEach(({ group }, i) => {
      const def    = agentDefs[i];
      const tl = gsap.timeline({ repeat: -1, delay: i * 2.5 });
      tl.set(group.position, { z: def.startZ });
      tl.to(group.position, {
        z:        2,
        duration: (def.startZ - 2) / def.speed,
        ease:     'none',
        onComplete() { group.position.z = def.startZ; },
      });
    });

    // ── Clock / RAF ───────────────────────────────────────────
    const clock = new THREE.Clock();
    let   t     = 0;
    let   raf   = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      t += dt;

      // Mouse lerp
      mouse.cx += (mouse.tx - mouse.cx) * 0.045;
      mouse.cy += (mouse.ty - mouse.cy) * 0.045;

      // Camera
      camera.position.x  = mouse.cx * 0.55;
      camera.position.y  = 2.8 - mouse.cy * 0.35 + Math.sin(t * 0.38) * 0.06;
      camera.lookAt(0, 1.2, 0);

      // Update uniform times
      ambMat.uniforms.uTime.value    = t;
      floorMat.uniforms.uTime.value  = t;

      // Agents
      agents.forEach(({ pts, matUni, origPos, dissolveV, group }, ai) => {
        matUni.uniforms.uTime.value = t;

        const posArr = pts.geometry.attributes.position.array as Float32Array;
        const alpArr = pts.geometry.attributes.aAlpha.array   as Float32Array;

        for (let i = 0; i < PARTICLES_PER_AGENT; i++) {
          const ox = origPos[i*3], oy = origPos[i*3+1], oz = origPos[i*3+2];

          if (dissolveProgress > 0.005) {
            const d = dissolveProgress * dissolveProgress;
            posArr[i*3]   = ox + dissolveV[i*3]   * d * 3.5;
            posArr[i*3+1] = oy + dissolveV[i*3+1] * d * 3.5;
            posArr[i*3+2] = oz + dissolveV[i*3+2] * d * 3.5;
            alpArr[i]     = Math.max(0, 1 - dissolveProgress * 1.2);
          } else {
            // Subtle organic oscillation
            const jitter = 0.007;
            posArr[i*3]   = ox + Math.sin(t * 2.1 + i * 0.11) * jitter;
            posArr[i*3+1] = oy + Math.sin(t * 1.6 + i * 0.17) * jitter;
            posArr[i*3+2] = oz + Math.cos(t * 1.9 + i * 0.13) * jitter;
            alpArr[i]     = 1;
          }
        }

        pts.geometry.attributes.position.needsUpdate = true;
        pts.geometry.attributes.aAlpha.needsUpdate   = true;

        // Sway
        group.position.x = agentDefs[ai].ox + Math.sin(t * 0.22 + ai * 1.8) * 0.08;
      });

      // Ambient float upward
      const ap = ambGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < AMBIENT_COUNT; i++) {
        ap[i*3+1] += dt * (0.08 + (i % 7) * 0.01);
        ap[i*3]   += Math.sin(t * 0.08 + i) * 0.001;
        if (ap[i*3+1] > 14) {
          ap[i*3+1] = 0;
          ap[i*3]   = (Math.random() - 0.5) * 50;
          ap[i*3+2] = (Math.random() - 0.5) * 50;
        }
      }
      ambGeo.attributes.position.needsUpdate = true;

      // Animate lights
      blueLight.position.set(
        Math.sin(t * 0.42) * 6,
        4 + Math.sin(t * 0.28) * 1.5,
        Math.cos(t * 0.42) * 6 + 4
      );
      violetLight.position.set(
        Math.cos(t * 0.38 + 1) * 6,
        4 + Math.cos(t * 0.24 + 1) * 1.5,
        Math.sin(t * 0.38 + 1) * 6 + 4
      );

      renderer.render(scene, camera);
    };

    animate();
    setTimeout(() => onLoad?.(), 600);

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ── Cleanup ───────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize',    onResize);
      st.kill();
      gsap.killTweensOf(agents.map(a => a.group.position));

      agents.forEach(({ pts }) => {
        pts.geometry.dispose();
        (pts.material as THREE.ShaderMaterial).dispose();
      });
      ambGeo.dispose();
      ambMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();

      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}
