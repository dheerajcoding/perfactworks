'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// @ts-ignore: plain JS module shared with the 3D scene
import { scroll } from './store'

/**
 * Drives the homepage film:
 * - maps scroll to a story position (0..5) by interpolating between chapter centres
 * - Lenis smooth scrolling + anchor fly-to
 * - GSAP ScrollTrigger reveals ([data-reveal], [data-stagger])
 * - magnetic buttons ([data-magnetic])
 */
export default function ScrollDirector() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scroll.reduced = reduced
    const html = document.documentElement
    html.classList.add('home-film')

    let centres: number[] = []
    const measure = () => {
      centres = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]')).map((el) => {
        const r = el.getBoundingClientRect()
        return r.top + window.scrollY + Math.min(r.height, window.innerHeight) / 2
      })
    }
    const update = () => {
      if (!centres.length) return
      const y = window.scrollY + window.innerHeight / 2
      let s = 0
      if (y <= centres[0]) s = 0
      else if (y >= centres[centres.length - 1]) s = centres.length - 1
      else
        for (let i = 0; i < centres.length - 1; i++) {
          if (y < centres[i + 1]) { s = i + (y - centres[i]) / (centres[i + 1] - centres[i]); break }
        }
      scroll.target = s
    }

    let lenis: Lenis | null = null
    let tick: ((t: number) => void) | null = null
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a || !lenis) return
      const el = document.querySelector(a.getAttribute('href') || '')
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -70, duration: 1.8 })
    }
    const onJump = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      const el = document.getElementById(id)
      if (!el) return
      if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.8 })
      else el.scrollIntoView()
    }
    window.addEventListener('home:jump', onJump)

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
      lenis.on('scroll', (e: { velocity: number }) => { scroll.velocity = e.velocity; ScrollTrigger.update(); update() })
      tick = (t: number) => lenis!.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      document.addEventListener('click', onAnchor)
    }
    const onScroll = () => update()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onResize = () => { measure(); update(); ScrollTrigger.refresh() }
    window.addEventListener('resize', onResize)
    measure(); update()
    const ro = new ResizeObserver(() => { measure(); update() })
    ro.observe(document.body)

    // magnetic buttons: pulled gently toward the cursor
    const magnets = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const fine = window.matchMedia('(pointer: fine)').matches
    const moveFns: Array<[HTMLElement, (e: PointerEvent) => void, () => void]> = []
    if (!reduced && fine) {
      magnets.forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const x = (e.clientX - r.left - r.width / 2) * 0.25
          const y = (e.clientY - r.top - r.height / 2) * 0.35
          el.style.transform = `translate(${x}px, ${y}px)`
        }
        const leave = () => { el.style.transform = '' }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        moveFns.push([el, move, leave])
      })
    }

    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((wrap) => {
        gsap.from(wrap.children, {
          y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: wrap, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })
    })

    return () => {
      ctx.revert()
      ro.disconnect()
      html.classList.remove('home-film')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('home:jump', onJump)
      document.removeEventListener('click', onAnchor)
      moveFns.forEach(([el, m, l]) => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l) })
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])
  return null
}
