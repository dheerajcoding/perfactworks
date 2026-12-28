'use client'
import { createElement, useEffect, useRef } from 'react'

const GLYPHS = '01<>/{}[]#$%&*+=?ABCDEFXYZ'

/**
 * Heading that "decodes" from random glyphs into its real text when it scrolls into view.
 * The real text is server-rendered (good for SEO and screen readers); only the animation is client-side.
 */
export default function DecodeText({ as = 'h2', text, className = '' }: { as?: 'h1' | 'h2' | 'h3'; text: string; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const span = el.querySelector<HTMLSpanElement>('[data-decode]')
    if (!span) return
    let raf = 0, done = false
    const run = () => {
      const start = performance.now(), dur = 900 + text.length * 12
      const frame = (now: number) => {
        const p = Math.min((now - start) / dur, 1)
        const reveal = Math.floor(p * text.length)
        let out = text.slice(0, reveal)
        for (let i = reveal; i < text.length; i++) out += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        span.textContent = out
        if (p < 1) raf = requestAnimationFrame(frame)
        else span.textContent = text
      }
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !done) { done = true; run() } }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf); span.textContent = text }
  }, [text])
  return createElement(as, { ref, className, 'aria-label': text }, <span data-decode aria-hidden="true">{text}</span>)
}
