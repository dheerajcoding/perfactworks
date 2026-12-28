'use client';
// "Codebase" background: floating editor windows, a living git graph, falling code glyphs
// and container pods that boot up during the Scale chapter. Everything is procedural.
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);
function rng(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------- code snippets shown in the floating editors ---------------- */
const SNIPPETS = [
  ['routes/leads.js', [
    "router.post('/meta/leadgen', verifySig, async (req, res) => {",
    '  const lead = await Lead.create(parse(req.body));',
    "  await queue.add('assign', { id: lead._id });",
    "  io.to('managers').emit('lead:new', lead);",
    '  res.sendStatus(201);',
    '});',
  ]],
  ['models/Lead.js', [
    'const LeadSchema = new Schema({',
    '  name: { type: String, required: true },',
    "  phone: { type: String, index: true },",
    "  source: { type: String, enum: ['meta', 'web', 'ads'] },",
    "  status: { type: String, default: 'new' },",
    '  owner: { type: ObjectId, ref: "Agent" },',
    '}, { timestamps: true });',
  ]],
  ['services/whatsapp.ts', [
    'export async function sendWelcome(lead: Lead) {',
    '  return wa.messages.create({',
    '    to: lead.phone,',
    "    template: 'welcome_v2',",
    "    language: 'en',",
    '    params: [lead.name],',
    '  });',
    '}',
  ]],
  ['agents/voice.ts', [
    '// speech → text → reply → speech',
    'stream.on("audio", async (chunk) => {',
    '  const text = await stt.transcribe(chunk);',
    '  const reply = await llm.respond(ctx, text);',
    '  call.play(await tts.speak(reply));',
    "  await crm.log(call.id, { text, reply });",
    '});',
  ]],
  ['components/Pipeline.tsx', [
    'export default function Pipeline() {',
    "  const leads = useLive('leads');",
    '  return (',
    '    <Board>',
    '      {stages.map((s) => (',
    '        <Column key={s.id} items={leads[s.id]} />',
    '      ))}',
    '    </Board>',
    '  );',
    '}',
  ]],
  ['.github/workflows/deploy.yml', [
    'on: { push: { branches: [main] } }',
    'jobs:',
    '  deploy:',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - run: npm ci && npm test',
    '      - run: npm run build',
    '      - run: ssh prod "pm2 reload all"',
  ]],
  ['sockets/dashboard.js', [
    'io.on("connection", (socket) => {',
    '  socket.join(socket.user.tenant);',
    '  sub.on("message", (ch, msg) => {',
    '    io.to(ch).emit("update", JSON.parse(msg));',
    '  });',
    '});',
  ]],
  ['nginx/perfactworks.conf', [
    'server {',
    '  listen 443 ssl http2;',
    '  server_name perfactworks.com;',
    '  location / {',
    '    proxy_pass http://127.0.0.1:3000;',
    '    proxy_set_header Host $host;',
    '  }',
    '}',
  ]],
];

const KW = /\b(const|let|await|async|return|export|default|function|new|import|from|on|jobs|steps|server|location|listen|true|false)\b/g;
function paintEditor([file, lines], accent) {
  const W = 640, H = 400, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  // window body
  const r = 18;
  g.fillStyle = 'rgba(6,16,20,0.92)';
  g.beginPath(); if (g.roundRect) g.roundRect(4, 4, W - 8, H - 8, r); else g.rect(4, 4, W - 8, H - 8); g.fill();
  g.strokeStyle = accent; g.globalAlpha = 0.55; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1;
  // title bar
  g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(6, 6, W - 12, 46);
  ['#f2545b', '#ffb547', '#5eead4'].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(32 + i * 24, 29, 7, 0, 7); g.fill(); });
  g.font = '500 20px "JetBrains Mono", ui-monospace, monospace';
  g.fillStyle = '#9db4b1'; g.fillText(file, 112, 36);
  // code
  g.font = '19px "JetBrains Mono", ui-monospace, monospace';
  lines.forEach((ln, i) => {
    const y = 92 + i * 34;
    g.fillStyle = 'rgba(157,180,177,0.45)'; g.fillText(String(i + 1).padStart(2, ' '), 18, y);
    // tokenise: comments, strings, keywords, rest
    let x = 62;
    const parts = ln.split(/('[^']*'|"[^"]*"|\/\/.*$)/);
    parts.forEach((p) => {
      if (!p) return;
      if (p.startsWith('//')) { g.fillStyle = '#5f7f7b'; g.fillText(p, x, y); x += g.measureText(p).width; return; }
      if (p.startsWith("'") || p.startsWith('"')) { g.fillStyle = '#ffb547'; g.fillText(p, x, y); x += g.measureText(p).width; return; }
      p.split(KW).forEach((tok) => {
        if (!tok) return;
        KW.lastIndex = 0;
        g.fillStyle = KW.test(tok) ? '#f2545b' : /[{}()[\];,.<>=]/.test(tok) && tok.length < 3 ? '#9db4b1' : '#d9f3ef';
        KW.lastIndex = 0;
        g.fillText(tok, x, y); x += g.measureText(tok).width;
      });
    });
  });
  // cursor
  g.fillStyle = accent; g.fillRect(62, 92 + lines.length * 34 - 18, 11, 22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function EditorPanels({ mobile, env }) {
  const group = useRef();
  // repaint once the monospace web font has loaded, so code renders in JetBrains Mono
  const [fontKey, setFontKey] = useState(0);
  useEffect(() => {
    if (!document.fonts?.load) return;
    document.fonts.load('19px "JetBrains Mono"').then(() => setFontKey(1)).catch(() => {});
  }, []);
  const panels = useMemo(() => {
    if (typeof document === 'undefined') return [];
    const r = rng(42);
    const spots = [
      [-16, 9, 6], [17, 12, -2], [-13, 6, -22], [22, 15, -30], [-24, 17, -42], [14, 7, -56],
      [-15, 10, -70], [20, 19, -84], [-22, 8, -98], [16, 11, -112], [-18, 22, -128], [24, 9, -140],
      [-10, 28, -156], [12, 34, -165],
    ].filter((_, i) => !mobile || i % 2 === 0);
    const accents = ['#5eead4', '#14b8a6', '#f2545b', '#ffb547'];
    return spots.map(([x, y, z], i) => {
      const accent = accents[i % accents.length];
      return { x, y, z, ph: r() * 6.28, rot: (x > 0 ? -1 : 1) * (0.35 + r() * 0.35), tilt: (r() - 0.5) * 0.15, tex: paintEditor(SNIPPETS[i % SNIPPETS.length], accent), accent };
    });
  }, [mobile, fontKey]);
  useEffect(() => () => panels.forEach((p) => p.tex.dispose()), [panels]);

  useFrame(() => {
    if (!group.current) return;
    const t = env.t;
    group.current.children.forEach((m, i) => {
      const p = panels[i];
      m.position.y = p.y + Math.sin(t * 0.6 + p.ph) * 0.45;
      m.rotation.y = p.rot + Math.sin(t * 0.3 + p.ph) * 0.05;
      m.rotation.z = p.tilt;
    });
  });
  return (
    <group ref={group}>
      {panels.map((p, i) => (
        <group key={i} position={[p.x, p.y, p.z]}>
          <mesh>
            <planeGeometry args={[9.6, 6]} />
            <meshBasicMaterial map={p.tex} transparent toneMapped={false} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0, -0.05]}>
            <planeGeometry args={[10.4, 6.8]} />
            <meshBasicMaterial color={p.accent} transparent opacity={0.07} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------- git graph on the floor: main + feature branches, commits flowing ---------------- */
export function GitGraph({ mobile, env }) {
  const pulses = useRef();
  const { lines, commits, curves } = useMemo(() => {
    const curves = [], lines = [], commits = [];
    const main = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.08, 40), new THREE.Vector3(0, 0.08, -180)]);
    curves.push({ c: main, col: '#5eead4' });
    const r = rng(9);
    const branchCols = ['#f2545b', '#ffb547', '#38bdf8', '#a7f3e9'];
    for (let z = 20, k = 0; z > -170; z -= mobile ? 42 : 28, k++) {
      const side = k % 2 ? 1 : -1, w = 5 + r() * 5, len = 16 + r() * 10;
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.08, z), new THREE.Vector3(side * w * 0.6, 0.08, z - 3),
        new THREE.Vector3(side * w, 0.08, z - len * 0.35), new THREE.Vector3(side * w, 0.08, z - len * 0.7),
        new THREE.Vector3(side * w * 0.5, 0.08, z - len + 2), new THREE.Vector3(0, 0.08, z - len),
      ], false, 'centripetal');
      curves.push({ c, col: branchCols[k % branchCols.length] });
    }
    curves.forEach(({ c, col }, ci) => {
      const pts = c.getSpacedPoints(ci === 0 ? 220 : 60);
      lines.push({ geo: new THREE.BufferGeometry().setFromPoints(pts), col });
      const n = ci === 0 ? 34 : 4;
      for (let j = 1; j < n; j++) commits.push({ p: c.getPointAt(j / n), col: ci === 0 ? '#5eead4' : col });
    });
    return { lines, commits, curves };
  }, [mobile]);
  const nodes = useRef();
  const m = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    const col = new THREE.Color();
    commits.forEach((c, i) => {
      m.position.copy(c.p); m.scale.setScalar(1); m.updateMatrix();
      nodes.current.setMatrixAt(i, m.matrix); nodes.current.setColorAt(i, col.set(c.col));
    });
    nodes.current.instanceMatrix.needsUpdate = true; nodes.current.instanceColor.needsUpdate = true;
  }, [commits, m]);
  const P = curves.length * 2;
  useFrame(() => {
    if (!pulses.current) return;
    const t = env.t * (1 + env.speed * 3);
    for (let i = 0; i < P; i++) {
      const { c } = curves[i % curves.length];
      const u = ((t * (i % curves.length === 0 ? 0.035 : 0.12) + i * 0.37) % 1);
      c.getPointAt(u, m.position); m.position.y = 0.35; m.scale.setScalar(1 + env.speed * 1.5); m.updateMatrix();
      pulses.current.setMatrixAt(i, m.matrix);
    }
    pulses.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      {lines.map((l, i) => (
        <line key={i} geometry={l.geo}>
          <lineBasicMaterial color={l.col} transparent opacity={0.85} toneMapped={false} />
        </line>
      ))}
      <instancedMesh ref={nodes} args={[null, null, commits.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.32, 0.32, 0.14, 20]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={pulses} args={[null, null, P]} frustumCulled={false}>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ---------------- falling code glyphs (one draw call, glyph atlas shader) ---------------- */
const GLYPHS = '01{}[]<>/;=+*#$&()=>:?!%~|^ABCDEFxyz';
function glyphAtlas() {
  const S = 512, N = 8, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'); const cell = S / N;
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `bold ${cell * 0.7}px "JetBrains Mono", ui-monospace, monospace`;
  for (let i = 0; i < N * N; i++) g.fillText(GLYPHS[i % GLYPHS.length], (i % N) * cell + cell / 2, Math.floor(i / N) * cell + cell / 2);
  const t = new THREE.CanvasTexture(c); t.flipY = false; return t;
}
export function CodeRain({ mobile, env }) {
  const n = mobile ? 700 : 1800;
  const { geo, mat } = useMemo(() => {
    const r = rng(77), pos = new Float32Array(n * 3), glyph = new Float32Array(n), speed = new Float32Array(n), bright = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (r() - 0.5) * 140; pos[i * 3 + 1] = r() * 60; pos[i * 3 + 2] = 45 - r() * 230;
      glyph[i] = Math.floor(r() * 64); speed[i] = 1.5 + r() * 4; bright[i] = r() < 0.08 ? 1 : 0.35 + r() * 0.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aGlyph', new THREE.BufferAttribute(glyph, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    geo.setAttribute('aBright', new THREE.BufferAttribute(bright, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uAtlas: { value: typeof document !== 'undefined' ? glyphAtlas() : null }, uTime: { value: 0 }, uNight: { value: 1 }, uSize: { value: mobile ? 26 : 34 } },
      vertexShader: `
        attribute float aGlyph, aSpeed, aBright; uniform float uTime, uSize;
        varying float vGlyph, vAlpha;
        void main(){
          vec3 p = position;
          p.y = mod(p.y - uTime * aSpeed, 60.0);
          float flick = step(0.5, fract(sin(floor(uTime * 3.0 + aGlyph) * 12.9898) * 43758.5453));
          vGlyph = mod(aGlyph + flick * 7.0, 64.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float d = -mv.z;
          vAlpha = aBright * (1.0 - smoothstep(70.0, 190.0, d)) * smoothstep(0.0, 6.0, p.y) * (1.0 - smoothstep(48.0, 60.0, p.y));
          gl_PointSize = clamp(uSize * (20.0 / max(d, 1.0)), 2.0, 64.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D uAtlas; uniform float uNight; varying float vGlyph, vAlpha;
        void main(){
          vec2 cell = vec2(mod(vGlyph, 8.0), floor(vGlyph / 8.0));
          vec2 uv = (cell + gl_PointCoord) / 8.0;
          float a = texture2D(uAtlas, uv).a * vAlpha * (0.35 + 0.65 * uNight);
          if (a < 0.02) discard;
          gl_FragColor = vec4(mix(vec3(0.08,0.72,0.65), vec3(0.85,1.0,0.97), vAlpha), a);
        }`,
    });
    return { geo, mat };
  }, [n, mobile]);
  useEffect(() => () => { geo.dispose(); mat.uniforms.uAtlas.value?.dispose(); mat.dispose(); }, [geo, mat]);
  useFrame(() => { mat.uniforms.uTime.value = env.t * (1 + env.speed * 2); mat.uniforms.uNight.value = env.night; });
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

/* ---------------- container pods that boot during "Scale" and stay deployed ---------------- */
export function Pods({ mobile, env }) {
  const box = useRef(), wire = useRef();
  const list = useMemo(() => {
    const out = [], r = rng(5), cols = mobile ? 4 : 7, rows = mobile ? 4 : 6;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = (i - (cols - 1) / 2) * 7; if (Math.abs(x) < 5) continue;
      out.push({ x, z: -104 - j * 7, h: 1.6 + r() * 2.8, d: r() * 0.6, c: r() });
    }
    return out;
  }, [mobile]);
  const m = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    const col = new THREE.Color();
    list.forEach((p, k) => box.current.setColorAt(k, col.set(p.c > 0.85 ? '#f2545b' : p.c > 0.5 ? '#14b8a6' : '#0f766e')));
    box.current.instanceColor.needsUpdate = true;
  }, [list]);
  useFrame(() => {
    const boot = clamp((env.s - 3.1) / 0.9, 0, 1);
    box.current.visible = wire.current.visible = boot > 0.001;
    if (!box.current.visible) return;
    list.forEach((p, k) => {
      const b = smooth(clamp((boot - p.d * 0.6) / 0.4, 0, 1));
      const hover = Math.sin(env.t * 1.5 + k) * 0.15;
      m.position.set(p.x, 0.2 + (p.h / 2) * b + hover + 0.6, p.z);
      m.scale.set(4.4 * b + 0.001, p.h * b + 0.001, 4.4 * b + 0.001);
      m.rotation.y = (1 - b) * 1.2;
      m.updateMatrix();
      box.current.setMatrixAt(k, m.matrix);
      m.scale.multiplyScalar(1.06); m.updateMatrix();
      wire.current.setMatrixAt(k, m.matrix);
    });
    box.current.instanceMatrix.needsUpdate = true; wire.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={box} args={[null, null, list.length]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.35} metalness={0.4} transparent opacity={0.55} emissive="#0b3b36" />
      </instancedMesh>
      <instancedMesh ref={wire} args={[null, null, list.length]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial color="#5eead4" wireframe toneMapped={false} transparent opacity={0.8} />
      </instancedMesh>
    </>
  );
}
