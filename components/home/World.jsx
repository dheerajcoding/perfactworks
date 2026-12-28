'use client';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { KEYS, scroll } from './store';
import { EditorPanels, GitGraph, CodeRain, Pods } from './CodeWorld';

const N = KEYS.length;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);
// weight of chapter i at story position s (1 at its keyframe, 0 one chapter away)
const weight = (s, i) => smooth(clamp(1 - Math.abs(s - i), 0, 1));

// Seeded random so the city is identical on every load
function rng(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Shared per-frame environment, written by the director, read by every object
const env = { s: 0, speed: 0, t: 0, night: 1, core: new THREE.Vector3() };

/* ---------- Director: camera on a spline, sky, fog and light keyframes ---------- */
function Director({ mobile }) {
  const { camera, scene, size } = useThree();
  const sun = useRef();
  const amb = useRef();
  const data = useMemo(() => {
    const v = (a) => new THREE.Vector3(...a);
    const c = (h) => new THREE.Color(h);
    return {
      cam: new THREE.CatmullRomCurve3(KEYS.map((k) => v(k.cam)), false, 'centripetal'),
      tgt: new THREE.CatmullRomCurve3(KEYS.map((k) => v(k.tgt)), false, 'centripetal'),
      top: KEYS.map((k) => c(k.top)), bottom: KEYS.map((k) => c(k.bottom)), fog: KEYS.map((k) => c(k.fog)),
      ground: KEYS.map((k) => c(k.ground)), sun: KEYS.map((k) => c(k.sun)), sunPos: KEYS.map((k) => v(k.sunPos)),
      tmpC: new THREE.Color(), tmpV: new THREE.Vector3(), look: new THREE.Vector3(), off: 0,
    };
  }, []);

  useEffect(() => {
    scene.fog = new THREE.Fog('#06212a', 30, mobile ? 150 : 210);
    return () => { scene.fog = null; };
  }, [scene, mobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    env.t += scroll.reduced ? 0 : dt;
    // damped scroll
    const k = 1 - Math.exp(-dt * (scroll.reduced ? 30 : 3.2));
    scroll.current += (scroll.target - scroll.current) * k;
    const sp = clamp(Math.abs(scroll.velocity) / 60, 0, 1);
    scroll.speed += (sp - scroll.speed) * (1 - Math.exp(-dt * 4));
    scroll.velocity *= 0.9;
    const s = clamp(scroll.current, 0, N - 1);
    env.s = s; env.speed = scroll.reduced ? 0 : scroll.speed;

    const u = s / (N - 1);
    data.cam.getPoint(u, camera.position);
    data.tgt.getPoint(u, env.core);
    // gentle pointer parallax
    if (!scroll.reduced) {
      camera.position.x += state.pointer.x * 1.2;
      camera.position.y += state.pointer.y * 0.6;
    }
    camera.lookAt(env.core);

    // keyframe interpolation
    const i = Math.min(Math.floor(s), N - 2);
    const f = smooth(s - i);
    const lerpC = (arr, out) => out.lerpColors(arr[i], arr[i + 1], f);
    scene.fog.color.copy(lerpC(data.fog, data.tmpC));
    if (env.sky) {
      env.sky.uniforms.uTop.value.lerpColors(data.top[i], data.top[i + 1], f);
      env.sky.uniforms.uBottom.value.lerpColors(data.bottom[i], data.bottom[i + 1], f);
    }
    if (env.ground) {
      env.ground.uniforms.uBase.value.lerpColors(data.ground[i], data.ground[i + 1], f);
      env.ground.uniforms.uFog.value.copy(scene.fog.color);
      env.ground.uniforms.uCam.value.copy(camera.position);
      env.ground.uniforms.uTime.value = env.t;
      env.ground.uniforms.uCore.value.copy(env.core);
      env.ground.uniforms.uPing.value = env.speed;
    }
    if (sun.current) {
      sun.current.color.lerpColors(data.sun[i], data.sun[i + 1], f);
      sun.current.intensity = THREE.MathUtils.lerp(KEYS[i].sunI, KEYS[i + 1].sunI, f);
      sun.current.position.lerpVectors(data.sunPos[i], data.sunPos[i + 1], f);
    }
    if (amb.current) amb.current.intensity = THREE.MathUtils.lerp(KEYS[i].amb, KEYS[i + 1].amb, f);
    env.night = 1 - clamp((KEYS[i].sunI * (1 - f) + KEYS[i + 1].sunI * f - 0.35) / 1.2, 0, 1);

    // frame the core opposite the text panel on wide screens
    const wide = size.width >= 900;
    const side = wide ? THREE.MathUtils.lerp(KEYS[i].side, KEYS[i + 1].side, f) : 0;
    data.off += (side * size.width * 0.17 - data.off) * 0.1;
    camera.fov = size.width / size.height < 0.8 ? 62 : 46;
    if (Math.abs(data.off) > 0.5) camera.setViewOffset(size.width, size.height, -data.off, 0, size.width, size.height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }, -1);

  return (
    <>
      <ambientLight ref={amb} intensity={0.25} />
      <directionalLight ref={sun} position={[-20, 40, -60]} intensity={0.4} />
      <hemisphereLight args={['#bdf5ee', '#081014', 0.25]} />
    </>
  );
}

/* ---------- Sky dome with gradient + stars ---------- */
function Sky({ mobile }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTop: { value: new THREE.Color('#010508') }, uBottom: { value: new THREE.Color('#082a33') } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uTop; uniform vec3 uBottom; varying vec3 vP; void main(){ float h = smoothstep(-0.05, 0.55, vP.y); gl_FragColor = vec4(mix(uBottom, uTop, h), 1.); }',
  }), []);
  useEffect(() => { env.sky = mat; return () => { env.sky = null; }; }, [mat]);

  const stars = useRef();
  const geo = useMemo(() => {
    const r = rng(7), n = mobile ? 500 : 1400, p = new Float32Array(n * 3);
    for (let k = 0; k < n; k++) {
      const th = r() * Math.PI * 2, ph = Math.acos(r() * 0.9), R = 380;
      p[k * 3] = Math.sin(ph) * Math.cos(th) * R; p[k * 3 + 1] = Math.cos(ph) * R; p[k * 3 + 2] = Math.sin(ph) * Math.sin(th) * R;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return g;
  }, [mobile]);
  useFrame(({ camera }) => {
    if (!stars.current) return;
    stars.current.position.copy(camera.position);
    stars.current.material.opacity = env.night * 0.9;
    stars.current.visible = env.night > 0.02;
  });
  return (
    <>
      <mesh material={mat} renderOrder={-2}><sphereGeometry args={[400, 32, 16]} /></mesh>
      <points ref={stars} geometry={geo} renderOrder={-1}>
        <pointsMaterial color="#cffaf3" size={1.4} sizeAttenuation={false} transparent depthWrite={false} fog={false} />
      </points>
    </>
  );
}

/* ---------- Circuit ground: grid, streets and travelling pulses in one shader ---------- */
function Ground() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uBase: { value: new THREE.Color('#020b0e') }, uFog: { value: new THREE.Color('#06212a') },
      uCam: { value: new THREE.Vector3() }, uCore: { value: new THREE.Vector3() }, uTime: { value: 0 }, uPing: { value: 0 },
      uTeal: { value: new THREE.Color('#14b8a6') }, uCoral: { value: new THREE.Color('#f2545b') },
    },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `
      uniform vec3 uBase, uFog, uCam, uCore, uTeal, uCoral; uniform float uTime, uPing; varying vec3 vW;
      float grid(vec2 p, float w){ vec2 g = abs(fract(p - 0.5) - 0.5) / fwidth(p); return 1. - min(min(g.x, g.y) / w, 1.); }
      void main(){
        vec2 p = vW.xz;
        float fine = grid(p / 4., 1.0);
        float street = grid(p / 20., 1.6);
        float avenue = (1. - smoothstep(0.15, 0.6, abs(p.x))) ;
        float pulse = pow(max(sin(p.y * 0.12 + uTime * 2.6), 0.), 24.) * street;
        float pulse2 = pow(max(sin(p.x * 0.12 - uTime * 2.1), 0.), 24.) * street;
        // radar ping: a ring of light that sweeps out from the lead core across the city grid
        float dc = length(vW.xz - uCore.xz);
        float r = mod(uTime * 26., 160.);
        float ping = exp(-pow((dc - r) * 0.35, 2.)) * (1. - r / 160.) * (0.35 + fine * 0.9 + street);
        vec3 col = uBase + uTeal * (fine * 0.12 + street * 0.42) + uTeal * avenue * 0.5 + mix(uTeal, uCoral, 0.35) * (pulse + pulse2) * 1.4 + vec3(0.37, 0.92, 0.83) * ping * (0.6 + uPing);
        float d = length(vW - uCam);
        gl_FragColor = vec4(mix(col, uFog, smoothstep(30., 200., d)), 1.);
      }`,
  }), []);
  useEffect(() => { env.ground = mat; return () => { env.ground = null; }; }, [mat]);
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, -70]} material={mat}>
      <planeGeometry args={[520, 520]} />
    </mesh>
  );
}

/* ---------- Server-tower city (instanced), grows during "Scale" ---------- */
function windowTexture() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 128;
  const g = c.getContext('2d'); const r = rng(3);
  g.fillStyle = '#000'; g.fillRect(0, 0, 32, 128);
  for (let y = 4; y < 124; y += 6) for (let x = 3; x < 29; x += 7) {
    const v = r();
    if (v > 0.45) { g.fillStyle = v > 0.93 ? '#f2545b' : v > 0.7 ? '#5eead4' : '#14b8a6'; g.globalAlpha = 0.4 + r() * 0.6; g.fillRect(x, y, 5, 2); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t;
}

function City({ mobile }) {
  const towers = useRef(); const caps = useRef();
  const list = useMemo(() => {
    const r = rng(11), out = [];
    const xr = mobile ? 70 : 110;
    for (let bx = -xr; bx < xr; bx += 20) for (let bz = 40; bz > -200; bz -= 20) {
      const spots = mobile ? [[10, 10]] : [[5, 5], [15, 5], [5, 15], [15, 15]];
      for (const [ox, oz] of spots) {
        const x = bx + ox + (r() - 0.5) * 2, z = bz - oz + (r() - 0.5) * 2;
        if (Math.abs(x) < 11) continue; // keep the camera avenue clear
        if (r() < 0.18) continue;
        const far = Math.min(Math.abs(x) / 60, 1);
        out.push({ x, z, w: 3 + r() * 3, d: 3 + r() * 3, h: 4 + r() * 10 + far * r() * 26, cap: r() });
      }
    }
    return out;
  }, [mobile]);
  const tex = useMemo(() => (typeof document !== 'undefined' ? windowTexture() : null), []);
  const m = useMemo(() => new THREE.Object3D(), []);
  const last = useRef(-1);

  useEffect(() => {
    if (!caps.current) return;
    const col = new THREE.Color();
    list.forEach((b, k) => caps.current.setColorAt(k, col.set(b.cap > 0.9 ? '#c2414a' : b.cap > 0.65 ? '#2bb3a3' : '#0e5f58')));
    caps.current.instanceColor.needsUpdate = true;
  }, [list]);

  useFrame(() => {
    const grow = 0.5 + 0.5 * smooth(clamp((env.s - 3.2) / 0.8, 0, 1));
    if (Math.abs(grow - last.current) < 0.002) return;
    last.current = grow;
    list.forEach((b, k) => {
      const h = b.h * grow;
      m.position.set(b.x, h / 2, b.z); m.scale.set(b.w, h, b.d); m.updateMatrix();
      towers.current.setMatrixAt(k, m.matrix);
      m.position.set(b.x, h + 0.08, b.z); m.scale.set(b.w + 0.3, 0.16, b.d + 0.3); m.updateMatrix();
      caps.current.setMatrixAt(k, m.matrix);
    });
    towers.current.instanceMatrix.needsUpdate = true; caps.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={towers} args={[null, null, list.length]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial color="#0b1b20" roughness={0.55} metalness={0.35} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.9} />
      </instancedMesh>
      <instancedMesh ref={caps} args={[null, null, list.length]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </>
  );
}

/* ---------- Data packets running along the streets (instanced) ---------- */
function Packets({ mobile }) {
  const ref = useRef();
  const n = mobile ? 110 : 320;
  const items = useMemo(() => {
    const r = rng(21);
    return Array.from({ length: n }, () => {
      const alongZ = r() < 0.7;
      const side = r() < 0.5 ? -2 : 2;
      const lane = alongZ ? Math.round((r() - 0.5) * 12) * 20 + side : -Math.round(r() * 11) * 20 + side;
      return { alongZ, lane, o: r() * 260, v: 6 + r() * 10, c: r() };
    });
  }, [n]);
  const m = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    const col = new THREE.Color();
    items.forEach((p, k) => ref.current.setColorAt(k, col.set(p.c > 0.85 ? '#f2545b' : p.c > 0.4 ? '#a7f3e9' : '#14b8a6')));
    ref.current.instanceColor.needsUpdate = true;
  }, [items]);
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05) * (scroll.reduced ? 0 : 1 + env.speed * 5);
    items.forEach((p, k) => {
      const d = ((p.o + t.current * p.v) % 260);
      if (p.alongZ) { m.position.set(p.lane, 0.35, 50 - d); m.rotation.set(0, 0, 0); }
      else { m.position.set(-130 + d, 0.35, p.lane); m.rotation.set(0, Math.PI / 2, 0); }
      m.scale.set(0.35, 0.35, 1.6 + env.speed * 3);
      m.updateMatrix(); ref.current.setMatrixAt(k, m.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, n]} frustumCulled={false}>
      <boxGeometry />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

/* ---------- Hero object: the lead core. Ignites on load, reacts to scroll speed ---------- */
function LeadCore() {
  const g = useRef(), core = useRef(), shell = useRef(), light = useRef(), halo = useRef();
  const rings = useRef(), bars = useRef(), beam = useRef(), trail = useRef();
  const m = useMemo(() => new THREE.Object3D(), []);
  const BARS = 48;
  useFrame((_, dt) => {
    const t = env.t, s = env.s, sp = env.speed;
    const ignite = smooth(clamp(t / 1.8, 0, 1));
    g.current.position.copy(env.core);
    const spin = (0.25 + sp * 3.5) * Math.min(dt, 0.05);
    core.current.rotation.x += spin; core.current.rotation.y += spin * 1.3;
    shell.current.rotation.y -= spin * 0.8; shell.current.rotation.z += spin * 0.4;
    const pulse = 1 + Math.sin(t * 2.2) * 0.03 + sp * 0.25;
    core.current.scale.setScalar(ignite * pulse);
    shell.current.scale.setScalar((1 + sp * 0.5) * ignite);
    core.current.material.emissiveIntensity = 0.5 + ignite * 0.8 + sp * 2;
    light.current.intensity = (6 + sp * 18) * ignite;
    halo.current.material.opacity = (0.12 * ignite + sp * 0.15) * (0.4 + 0.6 * env.night);

    // Route: orbiting CRM rings
    const wR = weight(s, 2);
    rings.current.visible = wR > 0.01;
    rings.current.children.forEach((r, k) => {
      r.rotation.x = t * (0.4 + k * 0.25) + k; r.rotation.y = t * (0.3 + k * 0.2);
      r.scale.setScalar(wR * (1 + k * 0.35)); r.material.opacity = wR * 0.8;
    });

    // Converse: voice waveform ring
    const wC = weight(s, 3);
    bars.current.visible = wC > 0.01;
    if (wC > 0.01) {
      for (let k = 0; k < BARS; k++) {
        const a = (k / BARS) * Math.PI * 2;
        const h = (0.3 + Math.abs(Math.sin(t * 5 + k * 0.7) * Math.sin(t * 1.7 + k * 0.23)) * 2.4) * wC;
        m.position.set(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4); m.rotation.set(0, -a, 0);
        m.scale.set(0.09, Math.max(h, 0.01), 0.09); m.updateMatrix(); bars.current.setMatrixAt(k, m.matrix);
      }
      bars.current.instanceMatrix.needsUpdate = true;
    }

    // Launch: beam to the ground and a rising trail
    const wL = smooth(clamp(s - 4, 0, 1));
    beam.current.visible = trail.current.visible = wL > 0.01;
    const hgt = env.core.y;
    beam.current.scale.set(1, Math.max(hgt, 0.1), 1); beam.current.position.y = -hgt / 2;
    beam.current.material.opacity = wL * 0.35;
    trail.current.material.opacity = wL * (0.5 + 0.3 * Math.sin(t * 6));
  });
  return (
    <group ref={g}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={1} metalness={0.3} roughness={0.25} flatShading />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[2.5, 24, 16]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.15} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <pointLight ref={light} color="#5eead4" distance={40} decay={1.6} />
      <group ref={rings}>
        {[0, 1, 2].map((k) => (
          <mesh key={k}>
            <torusGeometry args={[3, 0.05, 8, 96]} />
            <meshBasicMaterial color={k === 1 ? '#f2545b' : '#5eead4'} transparent toneMapped={false} />
          </mesh>
        ))}
      </group>
      <instancedMesh ref={bars} args={[null, null, BARS]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial color="#a7f3e9" toneMapped={false} />
      </instancedMesh>
      <mesh ref={beam}>
        <cylinderGeometry args={[0.25, 1.6, 1, 24, 1, true]} />
        <meshBasicMaterial color="#5eead4" transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={trail} position={[0, -4, 0]}>
        <coneGeometry args={[0.9, 6, 16, 1, true]} />
        <meshBasicMaterial color="#f2545b" transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ---------- Capture: beacons firing leads into the core ---------- */
function Beacons({ mobile }) {
  const group = useRef();
  const target = useMemo(() => new THREE.Vector3(...KEYS[1].tgt), []);
  const beacons = useMemo(() => {
    const spots = [[-24, -18], [24, -26], [-34, -44], [30, -48], [18, -10], [-16, -6]].slice(0, mobile ? 4 : 6);
    return spots.map(([x, z], k) => {
      const a = new THREE.Vector3(x, 14, z);
      const mid = a.clone().lerp(target, 0.5).add(new THREE.Vector3(0, 10, 0));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, target);
      return { x, z, curve, tube: new THREE.TubeGeometry(curve, 48, 0.06, 6, false), o: k / 6 };
    });
  }, [mobile, target]);
  const dots = useRef([]);
  useFrame(() => {
    const w = weight(env.s, 1);
    group.current.visible = w > 0.01;
    if (w <= 0.01) return;
    group.current.traverse((c) => { if (c.material && c.userData.base) c.material.opacity = c.userData.base * w; });
    beacons.forEach((b, k) => {
      const d = dots.current[k]; if (!d) return;
      const p = (env.t * 0.45 + b.o) % 1;
      b.curve.getPoint(p, d.position);
      d.scale.setScalar(w);
    });
  });
  return (
    <group ref={group}>
      {beacons.map((b, k) => (
        <group key={k}>
          <mesh position={[b.x, 7, b.z]} userData={{ base: 0.35 }}>
            <cylinderGeometry args={[0.5, 0.5, 14, 12, 1, true]} />
            <meshBasicMaterial color="#f2545b" transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={b.tube} userData={{ base: 0.55 }}>
            <meshBasicMaterial color="#5eead4" transparent depthWrite={false} toneMapped={false} />
          </mesh>
          <mesh ref={(el) => (dots.current[k] = el)}>
            <sphereGeometry args={[0.35, 12, 12]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// theme: 'code' = floating editors, git graph, code rain, container pods
//        'city' = the original circuit city of server towers
export default function World({ mobile, theme = 'code' }) {
  return (
    <>
      <Director mobile={mobile} />
      <Sky mobile={mobile} />
      <Ground />
      {theme === 'city' ? (
        <City mobile={mobile} />
      ) : (
        <>
          <EditorPanels mobile={mobile} env={env} />
          <GitGraph mobile={mobile} env={env} />
          <CodeRain mobile={mobile} env={env} />
          <Pods mobile={mobile} env={env} />
        </>
      )}
      <Packets mobile={mobile} />
      <Beacons mobile={mobile} />
      <LeadCore />
    </>
  );
}
