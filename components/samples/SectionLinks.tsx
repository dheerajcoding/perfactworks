'use client'
import { useEffect } from 'react'

/** Makes the menu words inside a sample jump to that section of the sample. */
export default function SectionLinks() {
  useEffect(() => {
    const f = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[data-sec]'); if (!a) return
      const kids = document.querySelector('[data-sample] > div')?.children; if (!kids) return
      e.preventDefault(); const el = kids[Math.min(Number(a.getAttribute('data-sec')), kids.length - 1)]
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 52, behavior: 'smooth' })
    }
    document.addEventListener('click', f); return () => document.removeEventListener('click', f)
  }, [])
  return null
}
