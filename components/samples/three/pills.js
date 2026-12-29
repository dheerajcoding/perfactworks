// Pills with faces that fall, pile up and can be thrown. Physics runs flat (x and y) so every face stays towards the visitor.
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { stage } from './base.js'

const KINDS = [['cap', '#ff4f5e', '#fff6ea'], ['cap', '#2f6bff', '#ffd23f'], ['cap', '#12b886', '#f4fff9'], ['cap', '#ff9f1c', '#3b1f6b'], ['tab', '#ffffff', '#ffffff'], ['tab', '#ffd0e0', '#ffd0e0'], ['tab', '#ffe066', '#ffe066']]
const INK = '#1c1033'
const paint = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3), k = new THREE.Color(); for (let i = 0; i < p.count; i++) { k.set(typeof f === 'string' ? f : f(p.getX(i), p.getY(i), p.getZ(i))); c.set([k.r, k.g, k.b], i * 3) } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g }
function shape([kind, a, b], mood) {
  const parts = [], front = kind === 'cap' ? 0.5 : 0.3, ey = kind === 'cap' ? 0.42 : 0.12, ex = kind === 'cap' ? 0.18 : 0.26
  if (kind === 'cap') { parts.push(paint(new THREE.CapsuleGeometry(0.5, 1.05, 14, 36).toNonIndexed(), (x, y) => (y > -0.02 ? a : b))); parts.push(paint(new THREE.CylinderGeometry(0.515, 0.515, 0.07, 40, 1, true), a)) }
  else { const p = [[0, -0.28], [0.62, -0.28], [0.72, -0.24], [0.78, -0.14], [0.78, 0.14], [0.72, 0.24], [0.62, 0.28], [0, 0.28]].map(([x, y]) => new THREE.Vector2(x, y)); parts.push(paint(new THREE.LatheGeometry(p, 48).rotateX(Math.PI / 2), a)) }
  for (const s of [-1, 1]) parts.push(paint(new THREE.SphereGeometry(0.155, 20, 16).scale(1, 1.12, 0.5).translate(s * ex, ey, front - 0.02), '#ffffff'))
  const m = mood === 0 ? new THREE.TorusGeometry(0.15, 0.034, 10, 24, Math.PI).rotateZ(Math.PI) : mood === 1 ? new THREE.SphereGeometry(0.085, 16, 12).scale(1, 1.2, 0.4) : mood === 2 ? new THREE.CapsuleGeometry(0.03, 0.2, 6, 10).rotateZ(Math.PI / 2 + 0.2) : new THREE.CircleGeometry(0.17, 24, Math.PI, Math.PI)
  parts.push(paint(m.translate(0, ey - (mood === 0 || mood === 3 ? 0.2 : 0.29), front + (mood === 3 ? 0.025 : 0.0)), INK))
  for (const s of [-1, 1]) parts.push(paint(new THREE.SphereGeometry(0.075, 12, 10).scale(1.2, 0.75, 0.25).translate(s * (ex + 0.13), ey - 0.2, front - (kind === 'cap' ? 0.07 : 0)), '#ff8fa3'))
  return { geo: mergeGeometries(parts.map((g) => { g.deleteAttribute('uv'); return g })), ex, ey, front }
}

export function pills(canvas, api) {
  const s = stage(canvas, { fov: 24, shadows: true, env: 0.62 }), { scene, cam } = s, D = 26
  cam.position.set(0, 0, D); scene.add(new THREE.HemisphereLight('#ffffff', '#b99bff', 0.7))
  const sun = new THREE.DirectionalLight('#fff', 2.1); sun.position.set(-4, 9, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 9, bottom: -9, far: 40 }); scene.add(sun)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), new THREE.ShadowMaterial({ opacity: 0.17, color: '#2b0a66' })); wall.position.z = -1.1; wall.receiveShadow = true; scene.add(wall)

  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -16, 0) }); world.allowSleep = true; world.solver.iterations = 12
  world.defaultContactMaterial.restitution = 0.35; world.defaultContactMaterial.friction = 0.35
  const walls = [0, 1, 2, 3].map(() => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(30, 1, 6)) }); world.addBody(b); return b })
  const MAX = s.phone ? 26 : 46, mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.15 })
  const sets = KINDS.map((k, i) => { const f = shape(k, i % 4), m = new THREE.InstancedMesh(f.geo, mat, MAX); m.castShadow = true; m.count = 0; m.frustumCulled = false; scene.add(m); return { ...f, m } })
  const pupils = new THREE.InstancedMesh(new THREE.SphereGeometry(0.082, 14, 12).scale(1, 1, 0.5), new THREE.MeshPhysicalMaterial({ color: INK, roughness: 0.1, clearcoat: 1 }), MAX * 2); pupils.count = 0; pupils.frustumCulled = false; scene.add(pupils)
  const list = []; let W = 10, H = 6, total = 0, scale = 1
  const add = (x, y) => {
    const k = total++ % KINDS.length, cap = KINDS[k][0] === 'cap', z = scale * (0.86 + ((total * 37) % 30) / 100), b = new CANNON.Body({ mass: cap ? 1.3 : 1, linearDamping: 0.05, angularDamping: 0.25, sleepSpeedLimit: 0.25, sleepTimeLimit: 0.8 })
    b.linearFactor.set(1, 1, 0); b.angularFactor.set(0, 0, 1)
    if (cap) { for (const o of [-0.52, 0, 0.52]) b.addShape(new CANNON.Sphere(0.5 * z), new CANNON.Vec3(0, o * z, 0)); b.addShape(new CANNON.Box(new CANNON.Vec3(0.49 * z, 0.52 * z, 0.4 * z))) } else b.addShape(new CANNON.Sphere(0.78 * z))
    b.position.set(x, y, 0); b.quaternion.setFromEuler(0, 0, (total * 1.3) % 6.28 - 3.14); b.angularVelocity.z = ((total * 7) % 9) - 4; world.addBody(b)
    if (list.length >= MAX) world.removeBody(list.shift().b)
    list.push({ b, k, z, id: total, sq: 0 }); api.count(total)
  }
  const drop = (n) => { for (let i = 0; i < n; i++) setTimeout(() => add((Math.random() - 0.5) * W * 1.5, H + 1.5 + Math.random() * 2), i * 70) }

  // pointer: look, grab, throw
  const ray = new THREE.Vector3(), at = { x: 0, y: 3 }, to = (e) => { const r = canvas.getBoundingClientRect(); ray.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1, 0.5).unproject(cam).sub(cam.position); const t = -cam.position.z / ray.z; return { x: cam.position.x + ray.x * t, y: cam.position.y + ray.y * t } }
  let held = null, moved = 0, hist = []
  const pick = (p) => { let best = null, bd = 1.25 * scale; for (const o of list) { const d = Math.hypot(o.b.position.x - p.x, o.b.position.y - p.y); if (d < bd) { bd = d; best = o } } return best }
  s.on(canvas, 'pointerdown', (e) => { const p = to(e); held = pick(p); moved = 0; hist = [[p.x, p.y, performance.now()]]; if (held) { canvas.setPointerCapture(e.pointerId); held.b.wakeUp(); held.off = { x: held.b.position.x - p.x, y: held.b.position.y - p.y } } })
  s.on(window, 'pointermove', (e) => { const p = to(e); if (held) { moved += Math.hypot(p.x - at.x, p.y - at.y); hist.push([p.x, p.y, performance.now()]); if (hist.length > 6) hist.shift() } at.x = p.x; at.y = p.y; canvas.style.cursor = held ? 'grabbing' : pick(p) ? 'grab' : 'default' }, { passive: true })
  const up = () => { if (!held) return; const a = hist[0], z = hist[hist.length - 1], dt = Math.max(0.016, (z[2] - a[2]) / 1000); held.b.velocity.set(Math.max(-26, Math.min(26, (z[0] - a[0]) / dt)), Math.max(-26, Math.min(26, (z[1] - a[1]) / dt)), 0); held.b.angularVelocity.z = -held.b.velocity.x * 0.4; if (moved < 0.35) { held.sq = 1; held.b.velocity.y = 7; api.say(held.id) } held = null }
  s.on(canvas, 'pointerup', up); s.on(canvas, 'pointercancel', up)
  s.on(canvas, 'touchstart', (e) => { const p = to(e.touches[0]); if (pick(p)) e.preventDefault() }, { passive: false }) // scrolling still works on empty space

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QT = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), V = new THREE.Vector3(), E = new THREE.Euler()
  let g = -16
  const draw = (t) => {
    sets.forEach((x) => { x.m.count = 0 }); let n = 0
    for (const o of list) {
      o.sq *= 0.9; const q = Math.sin(o.sq * 12) * o.sq * 0.35, x = sets[o.k]
      Q.copy(o.b.quaternion); E.set(-(at.y - o.b.position.y) * 0.018, (at.x - o.b.position.x) * 0.022, 0); QT.setFromEuler(E); QT.multiply(Q); P.copy(o.b.position); S.set(o.z * (1 + q), o.z * (1 - q), o.z); M.compose(P, QT, S); x.m.setMatrixAt(x.m.count++, M)
      V.set(at.x - P.x, at.y - P.y, 0); const l = V.length() || 1; V.multiplyScalar(Math.min(1, l / 3) / l).applyQuaternion(Q.clone().invert())
      const blink = Math.sin(t * 0.9 + o.id * 2.1) > 0.985 ? 0.12 : 1
      for (const e of [-1, 1]) { const m2 = new THREE.Matrix4().makeTranslation(e * x.ex + V.x * 0.066, x.ey + V.y * 0.078, x.front + 0.045); m2.scale(S.set(1, blink, 1)); m2.premultiply(M); pupils.setMatrixAt(n++, m2) }
    }
    sets.forEach((x) => { x.m.instanceMatrix.needsUpdate = true }); pupils.count = n; pupils.instanceMatrix.needsUpdate = true
  }
  let started = false
  s.run((dt, t) => {
    if (!started) { started = true; if (s.quiet) { for (let i = 0; i < (s.phone ? 14 : 26); i++) add(((i * 2.3) % (W * 1.7)) - W * 0.85, -H + 1 + i * 0.5); for (let i = 0; i < 260; i++) world.step(1 / 60) } else drop(s.phone ? 16 : Math.min(32, Math.round(W * 2.7))) }
    if (held) { const b = held.b; b.velocity.set((at.x + held.off.x - b.position.x) * 14, (at.y + held.off.y - b.position.y) * 14, 0); b.wakeUp() }
    world.gravity.y += (g - world.gravity.y) * 0.08; if (!s.quiet || held) world.step(1 / 60, dt, 3)
    for (const o of list) { const p = o.b.position; p.z = 0; if (Math.abs(p.x) > W + 4 || Math.abs(p.y) > H * 4) { p.set(0, H, 0); o.b.velocity.setZero() } }
    draw(t)
  }, (w, h) => { H = Math.tan((24 * Math.PI) / 360) * D; W = H * (w / h); scale = s.phone ? 0.92 : 1.12; walls[0].position.set(0, -H - 1 + 0.15, 0); walls[1].position.set(0, H + 9, 0); walls[2].quaternion.setFromEuler(0, 0, Math.PI / 2); walls[2].position.set(-W - 1, 0, 0); walls[3].quaternion.setFromEuler(0, 0, Math.PI / 2); walls[3].position.set(W + 1, 0, 0) })
  return { dispose: s.dispose, more: () => drop(6), shake: () => list.forEach((o) => { o.b.wakeUp(); o.b.velocity.set((Math.random() - 0.5) * 22, 9 + Math.random() * 13, 0); o.b.angularVelocity.z = (Math.random() - 0.5) * 22 }), float: (v) => { g = v ? 1.4 : -16; walls[1].position.y = H + (v ? 1 : 9); list.forEach((o) => { o.b.wakeUp(); o.b.allowSleep = !v; if (v) o.b.velocity.set((Math.random() - 0.5) * 5, 2 + Math.random() * 4, 0) }) } }
}
