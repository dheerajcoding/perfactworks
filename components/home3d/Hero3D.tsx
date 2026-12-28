'use client'
import { useEffect, useRef } from 'react'

/** Shows a pre-rendered picture at once, then swaps in the live 3D scene on computers that can run it smoothly. */
export default function Hero3D() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = wrap.current!, cv = canvas.current!
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    if (!matchMedia('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches || nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4) return
    let raf = 0, dead = false, seen = true, dpr = Math.min(devicePixelRatio, 1.6)
    let hero: any
    const undo: (() => void)[] = []
    const start = async () => {
      try {
        const { createHero } = await import('./scene.js')
        if (dead) return
        const h = await createHero(cv)
        if (dead) { h.dispose(); return }
        hero = h
        const fit = () => hero.size(el.clientWidth, el.clientHeight, dpr)
        fit(); await hero.compile(); if (dead) return
        const ro = new ResizeObserver(fit); ro.observe(el); undo.push(() => ro.disconnect())
        const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }); io.observe(el); undo.push(() => io.disconnect())
        const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); hero.pointer(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1) }
        addEventListener('pointermove', move, { passive: true }); undo.push(() => removeEventListener('pointermove', move))
        let last = 0, slow = 0, n = 0; const t0 = performance.now()
        const loop = (t: number) => {
          raf = requestAnimationFrame(loop)
          if (!seen || document.hidden) { last = 0; return }
          hero.scroll(Math.min(1, scrollY / innerHeight)); hero.render((t - t0) / 1000)
          if (n === 2) el.dataset.live = '1'
          // drop the resolution, then stop, on machines that cannot keep up
          if (last && n > 20 && t - last > 34) slow++
          if (n && n % 90 === 0) { if (slow > 40) { if (dpr > 1) { dpr = 1; fit() } else { cancelAnimationFrame(raf); delete el.dataset.live } } slow = 0 }
          last = t; n++
        }
        raf = requestAnimationFrame(loop)
      } catch { /* no usable graphics card: the picture stays */ }
    }
    const idle = window.requestIdleCallback || ((f: () => void) => setTimeout(f, 300))
    const go = () => idle(() => { if (!dead) start() })
    if (document.readyState === 'complete') go(); else { addEventListener('load', go, { once: true }); undo.push(() => removeEventListener('load', go)) }
    return () => { dead = true; cancelAnimationFrame(raf); undo.forEach((f) => f()); hero?.dispose() }
  }, [])
  return (
    <div ref={wrap} className="hero3d">
      <picture>
        <source media="(min-width: 900px)" srcSet="/images/3d/hero.webp" />
        <img src="/images/3d/hero-sm.webp" alt="A laptop, a phone and browser windows showing websites designed by PerfactWorks" width={1300} height={1160} fetchPriority="high" />
      </picture>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  )
}
