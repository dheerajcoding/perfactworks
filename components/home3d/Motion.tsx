'use client'
import { useEffect } from 'react'

/**
 * All homepage scroll and pointer motion, driven by data attributes in app/page.tsx.
 * The page is complete without it: this loads after the page is ready and never runs for visitors who ask for reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let dead = false
    const undo: (() => void)[] = []
    const run = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      await new Promise((r) => setTimeout(r)) // let the page answer taps between steps
      if (dead) return
      gsap.registerPlugin(ScrollTrigger)
      const all = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s))
      const below = (e: Element) => e.getBoundingClientRect().top > innerHeight * 0.92
      const fine = matchMedia('(pointer: fine) and (min-width: 900px)').matches

      const ctx = gsap.context(() => {
        // headlines rise word by word
        if (fine) all('[data-words]').filter(below).forEach((h) => {
          if (!h.dataset.split) {
            h.dataset.split = '1'
            h.innerHTML = (h.textContent || '').split(' ').map((w) => `<span class="w"><span>${w.replace(/&/g, '&amp;')}</span></span>`).join(' ')
          }
          gsap.from(h.querySelectorAll('.w > span'), { yPercent: 110, rotate: 5, duration: 0.9, ease: 'power4.out', stagger: 0.045, scrollTrigger: { trigger: h, start: 'top 88%' } })
        })
        // cards come forward out of depth
        all('[data-deck]').forEach((d) => {
          const c = Array.from(d.children).filter(below)
          if (c.length) { gsap.set(c, { y: 70, rotateX: -16, opacity: 0, transformPerspective: 1100, transformOrigin: '50% 0%' }); ScrollTrigger.batch(c, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { y: 0, rotateX: 0, opacity: 1, duration: 0.95, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity' }) }) }
        })
        all('[data-drift]').forEach((e) => gsap.fromTo(e, { yPercent: Number(e.dataset.drift) }, { yPercent: -Number(e.dataset.drift), ease: 'none', scrollTrigger: { trigger: e.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }))
        // project cards stack: the one behind steps back
        const st = all('[data-stack] > *')
        if (innerWidth >= 900) st.forEach((c, i) => { if (i < st.length - 1) gsap.to(c.firstElementChild, { scale: 0.9, '--dim': 0.55, ease: 'none', scrollTrigger: { trigger: st[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } }) })
        all('[data-count]').filter(below).forEach((e) => { const end = Number(e.dataset.count), o = { v: 0 }; e.textContent = '0'; gsap.to(o, { v: end, duration: 1.5, ease: 'power2.out', onUpdate: () => { e.textContent = String(Math.round(o.v)) }, scrollTrigger: { trigger: e, start: 'top 90%' } }) })
        // timeline draws itself and lights each step
        const tl = document.querySelector<HTMLElement>('[data-timeline]')
        if (tl) {
          const steps = Array.from(tl.querySelectorAll<HTMLElement>('[data-step]')), wide = innerWidth >= 1024
          steps.forEach((s) => s.classList.remove('on'))
          gsap.fromTo(tl, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 78%', end: wide ? 'center 42%' : 'bottom 55%', scrub: 0.5, onUpdate: (t) => steps.forEach((s, i) => s.classList.toggle('on', t.progress >= (i + 0.35) / steps.length)) } })
        }
      })
      undo.push(() => ctx.revert())

      if (fine) {
        const { default: Lenis } = await import('lenis')
        if (dead) return
        const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -90 } })
        document.documentElement.classList.add('lenis')
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (t: number) => lenis.raf(t * 1000)
        gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
        undo.push(() => { gsap.ticker.remove(tick); lenis.destroy(); document.documentElement.classList.remove('lenis') })

        all('[data-magnet]').forEach((b) => {
          const x = gsap.quickTo(b, 'x', { duration: 0.45, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.45, ease: 'power3' })
          const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.28); y((e.clientY - r.top - r.height / 2) * 0.4) }
          const out = () => { x(0); y(0) }
          b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', out); undo.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', out); gsap.set(b, { clearProps: 'transform' }) })
        })
        all('[data-tilt]').forEach((c) => {
          const mv = (e: PointerEvent) => { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; c.style.setProperty('--rx', `${(0.5 - py) * 12}deg`); c.style.setProperty('--ry', `${(px - 0.5) * 14}deg`); c.style.setProperty('--gx', `${px * 100}%`); c.style.setProperty('--gy', `${py * 100}%`) }
          const out = () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') }
          c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', out); undo.push(() => { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', out) })
        })
        // a soft ring trails the normal pointer and opens up over links
        const ring = document.createElement('div'); ring.className = 'cursor-ring'; ring.setAttribute('aria-hidden', 'true'); ring.dataset.s = 'off'; document.body.append(ring)
        const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' })
        const mv = (e: PointerEvent) => { rx(e.clientX); ry(e.clientY); const t = e.target as Element; ring.dataset.s = t.closest?.('input,select,textarea') ? 'off' : t.closest?.('a,button,summary') ? 'big' : 'on' }
        addEventListener('pointermove', mv, { passive: true }); undo.push(() => { removeEventListener('pointermove', mv); ring.remove() })
      }
      const fresh = () => ScrollTrigger.refresh()
      document.fonts?.ready.then(() => !dead && fresh())
    }
    const idle = window.requestIdleCallback || ((f: () => void) => setTimeout(f, 200))
    const go = () => idle(() => { if (!dead) run() })
    if (document.readyState === 'complete') go(); else { addEventListener('load', go, { once: true }); undo.push(() => removeEventListener('load', go)) }
    return () => { dead = true; undo.reverse().forEach((f) => f()) }
  }, [])
  return null
}
