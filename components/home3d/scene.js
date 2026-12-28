// The hero scene: a laptop, a phone and floating browser windows. Also used to pre-render the still picture shown first.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import * as K from './kit.js'

const T = '/images/3d/'
export async function createHero(canvas, { base = '', still = false } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !still, preserveDrawingBuffer: still })
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.0
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.8; pm.dispose()
  K.lights(scene)
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60); cam.position.set(0, 0.35, 14.6)

  const load = new THREE.TextureLoader()
  const [laptop, phone, t1, t2, t3] = await Promise.all(['laptop', 'phone', 'tab1', 'tab2', 'tab3'].map((n) => load.loadAsync(base + T + n + '.webp').then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t })))

  const root = new THREE.Group(); scene.add(root)
  const items = []
  // depth: how strongly it follows the pointer; amp/speed: idle float; out: where it drifts as you scroll away
  const put = (o, p, rot, depth, amp, speed, out = [0, 0, 0], scale = 1) => { const g = new THREE.Group(); g.add(o); g.scale.setScalar(scale); g.position.set(...p); g.rotation.set(...rot); root.add(g); items.push({ g, p, rot, depth, amp, speed, out, ph: items.length * 1.7 }) }
  const one = (fn) => { const g = new THREE.Group(); fn(g); return g }

  put(K.laptop(laptop), [-0.25, -1.55, 0], [0.16, 0.42, 0], 0.25, 0.05, 0.7, [0, -0.6, 0], 1.02)
  put(K.phone(phone), [2.55, -0.75, 1.75], [0.02, -0.42, 0.06], 0.6, 0.1, 0.9, [1.2, 0.8, 1], 0.86)
  put(K.browser(t1), [-2.95, 1.5, -1.4], [0.06, 0.5, 0.04], 0.45, 0.13, 0.6, [-1.6, 1.2, 0], 0.88)
  put(K.browser(t2), [2.75, 1.95, -1.7], [0.05, -0.46, -0.04], 0.45, 0.12, 0.75, [1.8, 1.4, 0], 0.92)
  put(K.browser(t3), [-0.05, 2.62, -3.1], [0.1, 0.08, 0.02], 0.3, 0.1, 0.55, [0, 1.6, -1], 0.8)

  // floating interface pieces
  put(one((g) => { K.add(g, K.box(1.5, 0.95, 0.12, 0.055), K.mat('#eefdff')); [0.22, 0.4, 0.3, 0.58].forEach((h, i) => K.add(g, K.box(0.17, h, 0.12, 0.05), K.mat([K.C.turq, K.C.cyan, K.C.blue, K.C.teal][i]), [-0.45 + i * 0.3, -0.34 + h / 2, 0.1])) }), [-3.25, -0.55, 0.9], [0.05, 0.45, 0.05], 0.8, 0.14, 1, [-1.8, 0.2, 1], 0.9)
  put(one((g) => { K.add(g, K.pill(0.27, 0.62), K.mat(K.C.teal), [0, 0, 0], [0, 0, Math.PI / 2]); K.add(g, K.ball(0.23), K.mat(K.C.white), [0.3, 0, 0.17]) }), [1.15, -2.35, 2.3], [0.1, -0.3, 0.12], 1, 0.12, 1.1, [0.8, -0.8, 1.4], 0.78)
  put(one((g) => { K.add(g, K.box(1.05, 0.7, 0.24, 0.11), K.mat(K.C.blue)); K.add(g, new THREE.ConeGeometry(0.15, 0.32, 4), K.mat(K.C.blue), [-0.3, -0.4, 0], [Math.PI, 0.78, 0]); [-0.25, 0, 0.25].forEach((x) => K.add(g, K.ball(0.075), K.mat(K.C.white), [x, 0, 0.14])) }), [1.2, 1.2, 1.1], [0.05, -0.35, 0.1], 0.9, 0.13, 0.95, [0.6, 1.6, 1.6], 0.62)
  put(one((g) => g.add(K.pointer())), [-1.55, -2.2, 2.4], [0, -0.3, 0.5], 1.2, 0.1, 1.2, [-1, -0.8, 1.4], 0.8)
  put(one((g) => K.add(g, K.ring(0.42, 0.14), K.mat(K.C.cyan))), [-1.75, 2.95, 0.2], [0.7, 0.5, 0], 0.9, 0.16, 0.8, [-0.8, 1.4, 1])
  put(one((g) => K.add(g, K.ball(0.3), K.mat(K.C.sun))), [3.75, 0.5, 0.3], [0, 0, 0], 0.9, 0.16, 0.85, [1.6, 0.4, 0.6])
  put(one((g) => K.add(g, K.box(0.55, 0.55, 0.55, 0.14), K.mat(K.C.turq))), [3.5, -2.55, -0.2], [0.5, 0.6, 0.2], 0.8, 0.14, 0.9, [1.4, -0.6, 0])
  put(one((g) => K.add(g, K.ball(0.52), K.glass('#c4fbff', 0.38))), [-3.55, 0.4, -0.2], [0, 0, 0], 0.8, 0.15, 0.7, [-1.4, 0, 0.6])
  put(one((g) => K.add(g, K.pill(0.13, 0.42), K.mat(K.C.teal))), [0.9, 3.35, -0.6], [0.4, 0, 0.9], 0.8, 0.15, 1, [0.4, 1.6, 0])
  put(one((g) => K.add(g, K.ball(0.14), K.mat(K.C.blue))), [-2.75, -1.95, 1.5], [0, 0, 0], 1.1, 0.12, 1.1, [-1, -0.6, 1])

  const size = (w, h, dpr) => { r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = 14.6 * Math.max(1, 1.12 / cam.aspect); cam.updateProjectionMatrix() }
  const m = { x: 0, y: 0, tx: 0, ty: 0, s: 0 }
  const v = new THREE.Vector3()
  const render = (t = 0) => {
    m.x += (m.tx - m.x) * 0.06; m.y += (m.ty - m.y) * 0.06
    root.rotation.set(m.y * 0.07, m.x * 0.13, 0)
    for (const i of items) {
      const f = still ? 0 : Math.sin(t * i.speed + i.ph) * i.amp
      i.g.position.set(i.p[0] + m.x * i.depth * 0.28 + i.out[0] * m.s, i.p[1] - m.y * i.depth * 0.2 + f + i.out[1] * m.s, i.p[2] + i.out[2] * m.s)
      // small pieces lean away from the pointer when it comes close
      if (i.depth > 0.75) { v.copy(i.g.position).project(cam); const dx = v.x - m.x, dy = v.y + m.y, d = Math.hypot(dx, dy); if (d < 0.4 && (m.tx || m.ty)) { const k = (0.4 - d) * 1.5; i.g.position.x += (dx / (d + 0.05)) * k; i.g.position.y += (dy / (d + 0.05)) * k } }
      i.g.rotation.set(i.rot[0] + f * 0.25, i.rot[1] + m.x * 0.12 + (i.depth > 0.75 && !still ? Math.sin(t * 0.4 + i.ph) * 0.25 : 0), i.rot[2] + f * 0.12)
    }
    r.render(scene, cam)
  }
  return { size, render, pointer: (x, y) => { m.tx = x; m.ty = y }, scroll: (s) => { m.s = s }, compile: () => r.compileAsync(scene, cam), dispose: () => { scene.traverse((o) => { o.geometry?.dispose?.(); if (o.material?.map) o.material.map.dispose() }); r.dispose() } }
}
