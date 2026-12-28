'use client'
import { Component, ReactNode, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// three.js loads after the text has painted, so the page is readable immediately
const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false, loading: () => <div className="home-fallback-sky" /> })

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(e: Error) { console.warn('3D scene disabled:', e?.message) }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

// Without WebGL: a still gradient sky. Every word on the page stays readable.
const Fallback = () => <div className="home-fallback-sky" aria-hidden="true" />

export default function Background() {
  const [mode, setMode] = useState<'pending' | 'webgl' | 'fallback'>('pending')
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    setMobile(window.innerWidth < 768)
    const ok = hasWebGL()
    setMode(ok ? 'webgl' : 'fallback')
    document.documentElement.dataset.webgl = ok ? 'on' : 'off'
  }, [])
  return (
    <div className="fixed inset-0 -z-10 bg-ink" aria-hidden="true">
      {mode !== 'webgl' && <Fallback />}
      {mode === 'webgl' && (
        <Guard fallback={<Fallback />}>
          <Scene3D mobile={mobile} onLost={() => setMode('fallback')} />
        </Guard>
      )}
    </div>
  )
}
