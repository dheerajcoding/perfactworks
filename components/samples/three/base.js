import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
/** Renderer, resize, pause when off screen, and clean-up, shared by the three 3D samples. */
export function stage(canvas, { fov = 30, shadows = false, env = 0.7 } = {}) {
  const phone = innerWidth < 800
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 1.75)); r.toneMapping = THREE.NeutralToneMapping
  if (shadows) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap }
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = env; pm.dispose()
  const cam = new THREE.PerspectiveCamera(fov, 1, 0.1, 200), undo = []
  let sum = 0, ratio = r.getPixelRatio(), raf = 0, seen = true, last = 0, resize = () => {}
  const fit = () => { const w = canvas.parentElement.clientWidth, h = canvas.parentElement.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; resize(w, h); cam.updateProjectionMatrix() }
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); undo.push(() => t.removeEventListener(e, f, o)) }
  return { r, scene, cam, phone, on, quiet: matchMedia('(prefers-reduced-motion: reduce)').matches,
    run(frame, onSize) { if (onSize) resize = onSize; fit(); const ro = new ResizeObserver(fit); ro.observe(canvas.parentElement); const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0 }); io.observe(canvas); undo.push(() => { ro.disconnect(); io.disconnect() }); let n = 0
      const loop = (t) => { raf = requestAnimationFrame(loop); if (!seen || document.hidden) return; const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; frame(dt, t / 1000); r.render(scene, cam); n++; sum += dt; if (n % 50 === 0) { if (sum > 1.6 && n > 50) { if (ratio > 0.8) { ratio = Math.max(0.75, ratio * 0.75); r.setPixelRatio(ratio); fit() } else r.shadowMap.enabled = false } sum = 0 } if (n === 2) canvas.parentElement.dataset.live = '1' }; raf = requestAnimationFrame(loop) },
    dispose() { cancelAnimationFrame(raf); undo.forEach((f) => f()); scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose?.(); x.dispose() }) }); r.dispose() } }
}
