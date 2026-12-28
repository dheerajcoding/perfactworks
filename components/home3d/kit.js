// Shared 3D building blocks: used live in the hero, and to pre-render the service illustrations.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const C = { teal: '#0fb3ab', cyan: '#2fd3ee', turq: '#6ff0d8', blue: '#3f8cff', white: '#f7feff', deep: '#083743', sun: '#ffb454' }
const mats = new Map()
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o)
  if (!mats.has(k)) mats.set(k, new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.25, ...o }))
  return mats.get(k)
}
export const glass = (color = '#dffcff', opacity = 0.42) => mat(color, { transparent: true, opacity, roughness: 0.08, metalness: 0.1, clearcoat: 1, depthWrite: false })
export function add(parent, geo, m, p = [0, 0, 0], r = [0, 0, 0]) {
  const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); parent.add(x); return x
}
export const box = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001))
export const cyl = (a, b, h, s = 48) => new THREE.CylinderGeometry(a, b, h, s)
export const ball = (r) => new THREE.SphereGeometry(r, 48, 32)
export const ring = (r, t) => new THREE.TorusGeometry(r, t, 24, 80)
export const pill = (r, l) => new THREE.CapsuleGeometry(r, l, 12, 28)
const FLAT = [Math.PI / 2, 0, 0]

export function screen(w, h, tex, r = 0.05) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  const g = new THREE.ShapeGeometry(s, 10), p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h)
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }))
}
export function laptop(tex) {
  const g = new THREE.Group(), metal = mat('#cfe3e8', { metalness: 0.75, roughness: 0.3 })
  add(g, box(4.3, 0.14, 2.8, 0.07), metal, [0, 0, 0])
  add(g, box(3.7, 0.02, 1.25, 0.01), mat('#0c3a45', { roughness: 0.6 }), [0, 0.075, -0.45])
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) add(g, box(0.25, 0.03, 0.22, 0.012), mat('#174f5b', { roughness: 0.5 }), [-1.62 + c * 0.295, 0.095, -0.89 + r * 0.28])
  add(g, box(1.25, 0.012, 0.72, 0.005), mat('#b9d2d8', { metalness: 0.6 }), [0, 0.073, 0.83])
  const lid = new THREE.Group(); lid.position.set(0, 0.06, -1.38); lid.rotation.x = -0.24; g.add(lid)
  add(lid, box(4.3, 2.76, 0.1, 0.05), metal, [0, 1.38, 0])
  add(lid, box(4.18, 2.64, 0.02, 0.009), mat('#04222b'), [0, 1.38, 0.05])
  const s = screen(4.0, 2.42, tex, 0.05); s.position.set(0, 1.4, 0.066); lid.add(s)
  return g
}
export function phone(tex) {
  const g = new THREE.Group()
  add(g, box(1.32, 2.7, 0.15, 0.074), mat('#cfe3e8', { metalness: 0.8, roughness: 0.25 }))
  add(g, box(1.26, 2.64, 0.12, 0.059), mat('#04222b'), [0, 0, 0.026])
  const s = screen(1.18, 2.54, tex, 0.14); s.position.z = 0.0875; g.add(s)
  return g
}
export function browser(tex, w = 2.6, h = 1.69) {
  const g = new THREE.Group()
  add(g, box(w + 0.12, h + 0.36, 0.09, 0.044), mat(C.white, { roughness: 0.35 }))
  ;[C.teal, C.cyan, C.turq].forEach((c, i) => add(g, ball(0.045), mat(c), [-w / 2 + 0.08 + i * 0.14, h / 2 + 0.06, 0.05]))
  const s = screen(w, h, tex, 0.04); s.position.set(0, -0.09, 0.048); g.add(s)
  return g
}

export function pointer(m = mat(C.deep, { roughness: 0.4 })) {
  const s = new THREE.Shape(); [[0, 0], [0, -1.0], [0.24, -0.78], [0.4, -1.14], [0.56, -1.07], [0.4, -0.72], [0.72, -0.7]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5 }); g.center(); return new THREE.Mesh(g, m)
}

// ---------- one illustration per service
export const ART = {
  website(g) {
    add(g, box(3.5, 2.5, 0.22, 0.1), mat(C.white))
    add(g, box(3.5, 0.42, 0.26, 0.1), mat(C.teal), [0, 1.04, 0.01])
    ;[C.turq, C.white, C.sun].forEach((c, i) => add(g, ball(0.075), mat(c), [-1.48 + i * 0.24, 1.04, 0.15]))
    add(g, box(1.35, 1.35, 0.3, 0.1), mat(C.cyan), [-0.82, -0.12, 0.16])
    add(g, ball(0.24), mat(C.sun), [-1.1, 0.16, 0.36]); add(g, new THREE.ConeGeometry(0.42, 0.62, 4), mat(C.blue), [-0.66, -0.42, 0.42], [0, 0.78, 0])
    ;[1.25, 1.0, 0.72].forEach((w, i) => add(g, box(w, 0.17, 0.12, 0.055), mat(i ? '#bfe9ee' : C.deep), [0.3 + w / 2, 0.38 - i * 0.32, 0.14]))
    add(g, box(0.86, 0.34, 0.2, 0.09), mat(C.teal), [0.73, -0.72, 0.18])
    const c = pointer(); c.position.set(1.5, -1.0, 0.75); g.add(c)
  },
  webapp(g) {
    add(g, box(3.6, 0.2, 2.7, 0.1), mat(C.white), [0, -1.05, 0])
    ;[[0.5, C.turq], [0.95, C.cyan], [0.7, C.teal], [1.5, C.blue], [1.95, C.teal]].forEach(([h, c], i) => add(g, box(0.36, h, 0.36, 0.09), mat(c), [-1.3 + i * 0.52, -0.95 + h / 2, 0.45]))
    const d = new THREE.Group(); d.position.set(1.12, 0.35, -0.55); g.add(d)
    add(d, ring(0.6, 0.18), mat('#c5eef2')); add(d, new THREE.TorusGeometry(0.6, 0.2, 24, 80, 4), mat(C.teal)); add(d, ball(0.2), mat(C.sun))
    add(g, box(1.5, 0.9, 0.12, 0.05), glass('#c9f8ff', 0.6), [-0.95, 1.2, -0.75]); add(g, box(0.9, 0.12, 0.08, 0.035), mat(C.deep), [-1.1, 1.38, -0.64]); add(g, box(0.6, 0.12, 0.08, 0.035), mat(C.teal), [-1.25, 1.1, -0.64])
  },
  mobile(g) {
    add(g, box(1.75, 3.35, 0.28, 0.13), mat(C.deep), [0, 0, 0]); add(g, box(1.55, 3.12, 0.06, 0.028), mat('#d8fbff', { roughness: 0.15 }), [0, 0, 0.14])
    const k = [C.teal, C.blue, C.sun, C.cyan, C.turq, C.teal]; for (let i = 0; i < 6; i++) add(g, box(0.55, 0.55, 0.2, 0.09), mat(k[i]), [-0.36 + (i % 2) * 0.72, 0.95 - Math.floor(i / 2) * 0.72, 0.25 + (i === 1 ? 0.5 : 0)])
    add(g, box(1.28, 0.36, 0.16, 0.07), mat(C.teal), [0, -1.22, 0.24])
    add(g, ball(0.3), mat(C.sun), [1.35, 1.25, 0.35]); add(g, box(0.62, 0.62, 0.62, 0.15), mat(C.turq), [-1.45, -0.9, 0.4], [0.5, 0.6, 0.2]); add(g, ring(0.3, 0.1), mat(C.blue), [1.4, -0.75, 0.3], [0.5, 0.6, 0])
  },
  uiux(g) {
    const t = new THREE.Group(); t.position.set(-0.55, 0.85, 0); g.add(t); add(t, pill(0.45, 1.15), mat(C.teal), [0, 0, 0], [0, 0, Math.PI / 2]); add(t, ball(0.38), mat(C.white), [0.56, 0, 0.32])
    ;[C.cyan, C.blue, C.turq, C.sun].forEach((c, i) => add(g, cyl(0.36, 0.36, 0.16), mat(c), [-1.35 + i * 0.62, -0.55, i * 0.05], FLAT))
    add(g, box(2.7, 0.2, 0.2, 0.09), mat('#c5eef2'), [-0.4, -1.35, 0]); add(g, box(1.45, 0.22, 0.22, 0.1), mat(C.blue), [-1.03, -1.35, 0]); add(g, ball(0.27), mat(C.white), [-0.3, -1.35, 0.1])
    const p = new THREE.Group(); p.position.set(1.35, 0.1, 0.5); p.rotation.set(0, 0, -0.5); g.add(p)
    add(p, cyl(0.25, 0.25, 1.9, 6), mat(C.sun), [0, 0.35, 0]); add(p, cyl(0.27, 0.27, 0.26, 32), mat('#bcd8de', { metalness: 0.7 }), [0, 1.36, 0]); add(p, ball(0.27), mat(C.teal), [0, 1.52, 0]); add(p, new THREE.ConeGeometry(0.25, 0.55, 6), mat('#ffe3b8'), [0, -0.87, 0], [Math.PI, 0, 0]); add(p, new THREE.ConeGeometry(0.09, 0.2, 12), mat(C.deep), [0, -1.07, 0], [Math.PI, 0, 0])
  },
  ai(g) {
    add(g, box(2.3, 1.85, 1.5, 0.45), mat(C.white), [0, 0.1, 0]); add(g, box(1.85, 1.15, 0.3, 0.14), mat(C.deep), [0, 0.12, 0.68])
    ;[-0.42, 0.42].forEach((x) => add(g, pill(0.13, 0.2), mat(C.turq, { emissive: '#3df0d8', emissiveIntensity: 0.9 }), [x, 0.2, 0.86])); add(g, new THREE.TorusGeometry(0.2, 0.045, 16, 40, Math.PI), mat(C.turq, { emissive: '#3df0d8', emissiveIntensity: 0.9 }), [0, -0.1, 0.84], [0, 0, Math.PI])
    ;[-1.25, 1.25].forEach((x) => add(g, cyl(0.34, 0.34, 0.26), mat(C.teal), [x, 0.12, 0], [0, 0, Math.PI / 2])); add(g, cyl(0.06, 0.06, 0.5), mat(C.teal), [0, 1.25, 0]); add(g, ball(0.2), mat(C.sun), [0, 1.58, 0])
    add(g, box(1.5, 0.5, 1.0, 0.24), mat(C.teal), [0, -1.2, 0])
    const b = new THREE.Group(); b.position.set(1.5, 1.25, 0.55); g.add(b); add(b, box(1.15, 0.78, 0.28, 0.13), mat(C.blue)); add(b, new THREE.ConeGeometry(0.17, 0.36, 4), mat(C.blue), [-0.35, -0.45, 0], [Math.PI, 0.78, 0]); [-0.27, 0, 0.27].forEach((x) => add(b, ball(0.085), mat(C.white), [x, 0, 0.17]))
  },
  shop(g) {
    add(g, box(2.1, 2.1, 0.95, 0.14), mat(C.teal), [-0.15, -0.35, 0]); add(g, box(2.14, 0.42, 0.99, 0.12), mat('#0c9690'), [-0.15, 0.52, 0])
    ;[0.36, -0.36].forEach((z) => add(g, new THREE.TorusGeometry(0.52, 0.09, 20, 60, Math.PI), mat(C.white), [-0.15, 0.7, z]))
    add(g, new THREE.TorusGeometry(0.36, 0.075, 16, 48, Math.PI), mat(C.turq, {}), [-0.15, -0.32, 0.5], [0, 0, Math.PI]); [-0.36, 0.36].forEach((x) => add(g, ball(0.1), mat(C.turq), [-0.15 + x, -0.3, 0.5]))
    for (let i = 0; i < 3; i++) add(g, cyl(0.46, 0.46, 0.16), mat(C.sun, { metalness: 0.35 }), [1.32, -1.28 + i * 0.19, 0.5])
    add(g, cyl(0.46, 0.46, 0.16), mat(C.sun, { metalness: 0.35 }), [1.45, 0.15, 0.45], [1.25, 0, 0.35])
    const t = new THREE.Group(); t.position.set(-1.35, 0.9, 0.62); t.rotation.z = 0.5; g.add(t); add(t, box(0.62, 0.9, 0.12, 0.055), mat(C.blue)); add(t, ring(0.09, 0.035), mat(C.white), [0, 0.28, 0.07])
  },
  seo(g) {
    ;[[0.7, C.turq], [1.15, C.cyan], [1.7, C.teal], [2.4, C.blue]].forEach(([h, c], i) => add(g, box(0.5, h, 0.5, 0.12), mat(c), [-1.4 + i * 0.68, -1.3 + h / 2, -0.35]))
    const m = new THREE.Group(); m.position.set(-0.1, 0.35, 0.65); m.rotation.z = 0.75; g.add(m)
    add(m, ring(0.82, 0.14), mat(C.white)); add(m, cyl(0.76, 0.76, 0.06), glass('#bff6ff', 0.35), [0, 0, 0], FLAT); add(m, cyl(0.14, 0.14, 0.35), mat('#bcd8de', { metalness: 0.7 }), [0, -1.1, 0]); add(m, pill(0.19, 0.75), mat(C.deep), [0, -1.72, 0])
    const a = new THREE.Group(); a.position.set(1.45, 1.2, 0.2); a.rotation.z = -0.7; g.add(a); add(a, cyl(0.13, 0.13, 0.75), mat(C.sun)); add(a, new THREE.ConeGeometry(0.33, 0.48, 40), mat(C.sun), [0, 0.58, 0])
  },
  motion(g) {
    add(g, box(2.3, 1.7, 0.42, 0.2), mat(C.deep)); const s = new THREE.Shape(); s.moveTo(-0.26, -0.42); s.lineTo(-0.26, 0.42); s.lineTo(0.5, 0); s.closePath()
    add(g, new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.06, bevelSegments: 5 }), mat(C.turq, { emissive: '#1fae9c', emissiveIntensity: 0.35 }), [0, 0, 0.24])
    add(g, ring(1.95, 0.05), mat(C.cyan), [0, 0, 0], [1.25, 0.25, 0]); add(g, ball(0.27), mat(C.sun), [1.78, 0.48, 0.55]); add(g, ball(0.17), mat(C.blue), [-1.72, -0.5, -0.5])
    add(g, box(0.62, 0.62, 0.62, 0.13), mat(C.teal), [-1.3, 1.25, 0.2], [0.5, 0.6, 0]); add(g, new THREE.ConeGeometry(0.4, 0.7, 40), mat(C.blue), [1.25, -1.25, 0.4], [0.2, 0, -0.35]); add(g, ring(0.28, 0.12), mat(C.sun), [-1.05, -1.3, 0.45], [0.6, 0.5, 0])
  },
}
export function lights(scene) {
  scene.add(new THREE.HemisphereLight('#f4feff', '#7fd6dc', 0.7))
  const k = new THREE.DirectionalLight('#ffffff', 2.1); k.position.set(4, 7, 6); scene.add(k)
  const r = new THREE.DirectionalLight('#6fe9ff', 1.3); r.position.set(-6, 2, -3); scene.add(r)
  return k
}
