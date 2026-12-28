'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { waLink } from '@/components/home/content'

/** Floating WhatsApp button on every page. Hides while a lead form is on screen so it never covers it. */
export default function WhatsAppFloat() {
  const path = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [formVisible, setFormVisible] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    setFormVisible(false)
    const seen = new Set<Element>()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setFormVisible(seen.size > 0)
    })
    document.querySelectorAll('[data-lead-form]').forEach((el) => io.observe(el))
    return () => { window.removeEventListener('scroll', on); io.disconnect() }
  }, [path])
  const show = scrolled && !formVisible
  return (
    <a href={waLink('Hi PerfactWorks, I found you on your website and would like to discuss a project.')} target="_blank" rel="noopener"
      aria-label="Chat with PerfactWorks on WhatsApp" tabIndex={show ? 0 : -1} aria-hidden={!show}
      className={`fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7)] transition-all duration-300 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-2.6-1.6 9.6 9.6 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5a.6.6 0 0 0 0-.6c0-.1-.7-1.7-1-2.3s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2 .8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3Z" /></svg>
    </a>
  )
}
