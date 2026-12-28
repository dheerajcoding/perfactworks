'use client'
import { useState } from 'react'

let first = true // the first page shows instantly; only moves between pages fade
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(() => { if (typeof window === 'undefined' || first) { first = false; return false } return true })
  return <div className={fade ? 'page-in' : undefined}>{children}</div>
}
