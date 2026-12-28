'use client'
import { useState } from 'react'

const T: { n: string; s: string; g: string; x: number; y: number; d: string }[] = [
  { n: 'React', s: 'Re', g: 'a', x: 15, y: 18, d: 'Screens that respond the moment someone clicks.' },
  { n: 'Next.js', s: 'Nx', g: 'a', x: 32, y: 9, d: 'Fast websites that Google can read properly. This one runs on it.' },
  { n: 'Flutter', s: 'Fl', g: 'a', x: 7, y: 45, d: 'One app for iPhone and Android with a custom look.' },
  { n: 'React Native', s: 'RN', g: 'a', x: 17, y: 74, d: 'Mobile apps that share code with your website.' },
  { n: 'Node.js', s: 'No', g: 'b', x: 52, y: 7, d: 'The engine behind live dashboards, chat and notifications.' },
  { n: 'Express', s: 'Ex', g: 'b', x: 71, y: 11, d: 'The connections between your app, payments and other tools.' },
  { n: 'Python', s: 'Py', g: 'b', x: 87, y: 24, d: 'Data work, reports and AI behind the scenes.' },
  { n: 'Java', s: 'Ja', g: 'b', x: 93, y: 49, d: 'Larger systems that need strict structure.' },
  { n: 'MongoDB', s: 'Mo', g: 'c', x: 35, y: 90, d: 'Flexible records such as leads, orders and messages.' },
  { n: 'PostgreSQL', s: 'Pg', g: 'c', x: 54, y: 93, d: 'Money, stock and anything that must always add up.' },
  { n: 'AWS', s: 'Aw', g: 'd', x: 72, y: 87, d: 'Hosting that grows when your traffic does.' },
  { n: 'Docker', s: 'Do', g: 'd', x: 88, y: 74, d: 'The same setup on every server, so launches are predictable.' },
  { n: 'AI models', s: 'AI', g: 'e', x: 28, y: 44, d: 'Chatbots, voice calls, summaries and scoring.' },
]
const TINT: Record<string, string> = { a: '#2fd3ee', b: '#0fb3ab', c: '#6ff0d8', d: '#3f8cff', e: '#ffb454' }

export default function TechMap() {
  const [on, setOn] = useState(1)
  const t = T[on]
  return (
    <div className="techmap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {T.map((n, i) => <path key={n.n} d={`M52 48 Q ${(52 + n.x) / 2 + (n.y - 48) * 0.16} ${(48 + n.y) / 2 - (n.x - 52) * 0.1} ${n.x} ${n.y}`} className={i === on ? 'on' : ''} vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="core" aria-live="polite"><b>{t.n}</b><span>{t.d}</span></div>
      <ul>
        {T.map((n, i) => (
          <li key={n.n} style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${-i * 0.9}s` }}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)} onFocus={() => setOn(i)} style={{ ['--c' as string]: TINT[n.g] }}><i aria-hidden="true">{n.s}</i>{n.n}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
