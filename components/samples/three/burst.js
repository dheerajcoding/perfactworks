// One capsule opens as you scroll. Its grains fly out and form a heart, a strand of DNA and a pharmacy cross.
import * as THREE from 'three'
import { stage } from './base.js'

const R = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x) }
export function burst(canvas, { progress }) {
  const s = stage(canvas, { fov: 32, env: 0.8 }), { scene, cam } = s, N = s.phone ? 1100 : 2000
  scene.add(new THREE.HemisphereLight('#fff', '#3a2bff', 0.6)); const L = new THREE.DirectionalLight('#fff', 2.2); L.position.set(5, 8, 9); scene.add(L); const L2 = new THREE.DirectionalLight('#ff8b7a', 1.4); L2.position.set(-8, -3, 4); scene.add(L2)
  const root = new THREE.Group(); scene.add(root)
  const shell = (col, op) => new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.08, clearcoat: 1, transparent: op < 1, opacity: op, side: THREE.DoubleSide, depthWrite: op === 1 })
  const half = (m) => { const p = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; p.push(new THREE.Vector2(Math.sin(a) * 1.5, -Math.cos(a) * 1.5 - 1.9)) } p.push(new THREE.Vector2(1.5, 0.06)); return new THREE.Mesh(new THREE.LatheGeometry(p, 64), m) }
  const top = new THREE.Group(), bot = new THREE.Group(), t0 = half(shell('#ff5a4e', 1)); t0.rotation.x = Math.PI; t0.scale.set(1.03, 1, 1.03); top.add(t0); bot.add(half(shell('#ffffff', 0.34))); root.add(top, bot)

  const A = [], put = () => new Float32Array(N * 3), inC = put(), out = put(), heart = put(), dna = put(), cross = put()
  for (let i = 0; i < N; i++) {
    const a = R(i) * 6.283, r = Math.sqrt(R(i + 9e3)) * 1.22, y = -2.75 + Math.pow(R(i + 5e3), 1.1) * 4.6, k = y < -1.9 ? Math.sqrt(Math.max(0, 1 - ((y + 1.9) / 1.4) ** 2)) : 1; inC.set([Math.cos(a) * r * k, y, Math.sin(a) * r * k], i * 3)
    const u = R(i + 1) * 2 - 1, v = R(i + 2) * 6.283, q = 3.5 + R(i + 3) * 4.5, w = Math.sqrt(1 - u * u); let ox = Math.cos(v) * w * q * 1.25, oy = u * q; if (s.phone) { if (oy < -2.4) oy = -oy } else if (ox < -2.4) ox = -ox; out.set([ox, oy, Math.sin(v) * w * q * 0.6], i * 3)
    { const t = R(i + 4) * 6.283, f = Math.pow(R(i + 6), 0.36); const x = 16 * Math.sin(t) ** 3, yy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t), th = (1 - f * f) * 1.5 + 0.12; heart.set([x * 0.2 * f, (yy * f + 1.5) * 0.2, (R(i + 8) * 2 - 1) * th], i * 3) }
    { const g = i % 10, h = (R(i + 7) * 2 - 1) * 4.5, tw = h * 1.15; if (g < 7) { const e = g % 2 ? 0 : Math.PI, j = 0.17; dna.set([Math.cos(tw + e) * 1.65 + (R(i + 11) - 0.5) * j * 2, h, Math.sin(tw + e) * 1.65 + (R(i + 12) - 0.5) * j * 2], i * 3) } else { const h2 = Math.round(h / 0.6) * 0.6, z = (R(i + 13) * 2 - 1) * 1.6; dna.set([Math.cos(h2 * 1.15) * z, h2, Math.sin(h2 * 1.15) * z], i * 3) } }
    { let x, yy; if (i % 5 < 3) { x = (R(i + 14) * 2 - 1) * 3.1; yy = (R(i + 15) * 2 - 1) * 1.02 } else { x = (R(i + 14) * 2 - 1) * 1.02; yy = (R(i + 15) * 2 - 1) * 3.1 } cross.set([x, yy, (R(i + 16) * 2 - 1) * 0.8], i * 3) }
    A.push(0.1 + R(i + 20) * 0.075)
  }
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 0.8 }), N); mesh.frustumCulled = false; root.add(mesh)
  const col = ['#ff5a4e', '#fff4e6', '#ffc53d', '#ff8fb0', '#8fd3ff'].map((c) => new THREE.Color(c)); for (let i = 0; i < N; i++) mesh.setColorAt(i, col[Math.floor(R(i + 30) * 5 * (i % 3 ? 1 : 0.4))])
  const KEY = [inC, out, heart, dna, cross], AT = [0.1, 0.24, 0.4, 0.62, 0.84], ease = (x) => x * x * (3 - 2 * x), M = new THREE.Matrix4(), m = { x: 0, y: 0, tx: 0, ty: 0 }, near = new THREE.Vector3()
  s.on(window, 'pointermove', (e) => { m.tx = (e.clientX / innerWidth) * 2 - 1; m.ty = -(e.clientY / innerHeight) * 2 + 1 }, { passive: true })
  let p = 0, dist = 15, shift = 0, spin = 0
  s.run((dt, t) => {
    p += (progress() - p) * (s.quiet ? 1 : 1 - Math.exp(-dt * 6)); m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06
    const open = ease(Math.min(1, Math.max(0, (p - 0.04) / 0.18))); top.position.y = open * 9; top.rotation.z = open * 0.9; bot.position.y = -open * (s.phone ? 15 : 9); bot.rotation.z = -open * 0.5; top.visible = bot.visible = open < 0.995
    let k = 0; while (k < 3 && p > AT[k + 1]) k++; const f = Math.min(1, Math.max(0, (p - AT[k]) / (AT[k + 1] - AT[k]))), a = KEY[k], b = KEY[k + 1]
    const still = 1 - open; spin += dt * (p > 0.5 && p < 0.74 ? 0.7 : 0.12) * (s.quiet ? 0 : 1)
    const face = p > 0.74 || (p > 0.1 && p < 0.5) ? 1 : 0; if (face) spin += (Math.round(spin / 6.283) * 6.283 - spin) * Math.min(1, dt * 4)
    root.rotation.set(m.y * -0.18, spin * (still ? 0.6 : 1) + m.x * 0.35 + (s.quiet ? 0 : Math.sin(t * 0.7) * 0.12 * face), still * 0.42 + (k === 2 ? 0.12 * f : k === 3 ? 0.12 * (1 - f) : 0)); root.position.set(shift, (s.phone ? 1.9 : 0) + Math.sin(t) * 0.12, 0)
    near.set(m.x * dist * 0.29 * cam.aspect - shift, m.y * dist * 0.29, 0)
    const beat = k === 1 || (k === 2 && f < 0.4) ? 1 + Math.max(0, Math.sin(t * 5.2)) ** 8 * 0.07 : 1
    for (let i = 0; i < N; i++) {
      const d = R(i + 40) * 0.4, g = ease(Math.min(1, Math.max(0, (f - d) / 0.6))), j = i * 3, arc = Math.sin(g * Math.PI) * (k ? 1.3 : 0.2), an = i + g * 4
      let x = (a[j] + (b[j] - a[j]) * g + Math.cos(an) * arc) * beat, y = (a[j + 1] + (b[j + 1] - a[j + 1]) * g + Math.sin(an) * arc) * beat, z = (a[j + 2] + (b[j + 2] - a[j + 2]) * g + Math.sin(an * 1.7) * arc) * beat
      if (k > 0) { x += Math.sin(t * 1.3 + i) * 0.03; y += Math.cos(t * 1.1 + i * 2) * 0.03; const dx = x - near.x, dy = y - near.y, q = dx * dx + dy * dy; if (q < 1.7) { const h = (1.7 - q) * 0.5 / (Math.sqrt(q) + 0.2); x += dx * h; y += dy * h } }
      M.makeScale(A[i], A[i], A[i]); M.setPosition(x, y, z); mesh.setMatrixAt(i, M)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, (w, h) => { const wide = w / h > 1.1; dist = wide ? 15 : 24; cam.position.set(0, 0, dist); shift = wide ? 3.3 : 0 })
  return { dispose: s.dispose }
}
