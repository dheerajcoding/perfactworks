'use client'
import { useEffect, useRef, useState } from 'react'
import { MOLECULES } from './molecules'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- 1. 24-hour chemist: an LED cross sign, drawn lamp by lamp ---------- */
export function LedCross() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!, N = 39, A = 13, P = 14
    cv.width = cv.height = N * P
    const inside = (x: number, y: number) => (x >= A && x < N - A) || (y >= A && y < N - A)
    // text is drawn small on a hidden canvas, then read back as lamps
    const text = (s: string) => { const c = document.createElement('canvas'), k = c.getContext('2d', { willReadFrequently: true })!; k.font = 'bold 11px Arial'; const w = Math.ceil(k.measureText(s).width); c.width = w; c.height = A; k.font = 'bold 11px Arial'; k.fillStyle = '#fff'; k.fillText(s, 0, 10.5); const d = k.getImageData(0, 0, w, A).data; return { w, on: (x: number, y: number) => x >= 0 && x < w && d[(y * w + x) * 4 + 3] > 110 } }
    const msg = text('OPEN ALL NIGHT')
    const glow = document.createElement('canvas'); glow.width = glow.height = P * 3; { const k = glow.getContext('2d')!, r = k.createRadialGradient(P * 1.5, P * 1.5, 0, P * 1.5, P * 1.5, P * 1.5); r.addColorStop(0, 'rgba(150,255,205,1)'); r.addColorStop(.2, 'rgba(20,235,125,.9)'); r.addColorStop(.36, 'rgba(0,200,100,.2)'); r.addColorStop(1, 'rgba(0,220,110,0)'); k.fillStyle = r; k.fillRect(0, 0, P * 3, P * 3) }
    const c = (N - 1) / 2
    const lit = (x: number, y: number, t: number) => {
      const p = t % 15
      const ax = Math.abs(x - c), ay = Math.abs(y - c), edge = Math.min(ax <= 6 ? 19 - ay : 99, ay <= 6 ? 19 - ax : 99), ringD = Math.min(Math.max(ax, ay) <= 19 ? edge : 99, 99)
      if (p < 3) return Math.max(ax, ay) + Math.min(ax, ay) * .4 < p * 9 ? 1 : .05
      if (p < 6) return ((Math.max(ax, ay) - (p - 3) * 11) % 6 + 6) % 6 < 2.6 ? 1 : .07
      if (p < 12.5) { const i = Math.round((p - 6) * 21) - N; if (y >= A && y < N - A) return msg.on(x + i, y - A) ? 1 : .05; return (Math.floor(ay) + Math.floor(t * 6)) % 4 === 0 ? .5 : .05 }
      return ringD < 2 || Math.sin(t * 9) > 0 ? 1 : .12
    }
    let raf = 0, seen = true, last = 0
    const draw = (t: number) => { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, N * P, N * P); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (inside(x, y)) { g.fillStyle = '#0c2a22'; g.beginPath(); g.arc(x * P + P / 2, y * P + P / 2, 3.4, 0, 7); g.fill() } g.globalCompositeOperation = 'lighter'; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (inside(x, y)) { const a = lit(x, y, t); if (a > .06) { g.globalAlpha = a; g.drawImage(glow, x * P - P, y * P - P) } } g.globalAlpha = 1 }
    if (still()) { draw(2.9); return }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }); io.observe(cv)
    const loop = (t: number) => { raf = requestAnimationFrame(loop); if (!seen || t - last < 40) return; last = t; draw(t / 1000 + 2.4) }
    raf = requestAnimationFrame(loop); return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])
  return <canvas ref={ref} role="img" aria-label="Green LED pharmacy cross showing the words open all night" className="led" />
}
export function NightClock() {
  const [t, set] = useState('')
  useEffect(() => { const f = () => set(new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })); f(); const i = setInterval(f, 10000); return () => clearInterval(i) }, [])
  return <>{t ? `It’s ${t}. ` : ''}We’re open.</>
}
export function NightOrder() {
  const AREA = [['Within 2 km', 25], ['2 to 5 km', 45], ['5 to 10 km', 70]] as const
  const [a, setA] = useState(0), [s, setS] = useState(-1)
  useEffect(() => { if (s < 0 || s > 2) return; const i = setTimeout(() => setS(s + 1), 1100); return () => clearTimeout(i) }, [s])
  const steps = ['Prescription photo received', 'Pharmacist has checked it', 'Medicines packed and billed', `Rider on the way, about ${AREA[a][1]} minutes`]
  return <div className="rounded-[28px] border border-white/15 bg-white/[.06] p-6 sm:p-8">
    <p className="text-lg font-semibold">How far are you?</p>
    <div className="mt-3 flex flex-wrap gap-2">{AREA.map(([l], i) => <button key={l} type="button" aria-pressed={i === a} onClick={() => { setA(i); setS(-1) }} className={`min-h-[46px] rounded-full px-5 font-semibold ${i === a ? 'bg-[#2df39b] text-[#04120d]' : 'bg-white/10'}`}>{l}</button>)}</div>
    <button type="button" onClick={() => setS(0)} className="mt-5 min-h-[54px] w-full rounded-full bg-[#ffb648] font-bold text-[#1c1204]">Send my prescription</button>
    <ol className="mt-6 space-y-3" aria-live="polite">{steps.map((x, i) => <li key={x} className={`flex items-center gap-3 transition-opacity duration-500 ${i <= s ? '' : 'opacity-60'}`}><i className={`h-4 w-4 flex-none rounded-full border-2 border-[#2df39b] ${i <= s ? 'bg-[#2df39b] shadow-[0_0_14px_#2df39b]' : ''}`} />{x}</li>)}</ol>
    <p className="mt-5 text-sm text-white/75">Sample only. Nothing is sent.</p>
  </div>
}

/* ---------- 2. Family store: a wooden cabinet whose drawers open ---------- */
const DRAWERS: [string, string, number, string][] = [['Paracetamol', '500 mg tablets', 142, '08/28'], ['Cetirizine', '10 mg tablets', 36, '11/28'], ['ORS', '21 g sachets', 88, '02/28'], ['Pantoprazole', '40 mg tablets', 12, '05/28'], ['Bandages', '6 cm rolls', 64, 'None'], ['Cough syrup', '100 ml bottles', 21, '01/28'], ['Vitamin C', '500 mg tablets', 57, '09/28'], ['Eye drops', '10 ml bottles', 18, '12/27'], ['Cotton', '100 g packs', 40, 'None'], ['Metformin', '500 mg tablets', 95, '07/28'], ['Antiseptic', '100 ml bottles', 33, '03/29'], ['Thermometer', 'Digital', 9, 'None']]
export function Cabinet() {
  const [o, setO] = useState(1), [q, setQ] = useState('')
  const hit = (n: string) => q.trim().length > 0 && n.toLowerCase().includes(q.trim().toLowerCase())
  const d = DRAWERS[o]
  return <div>
    <label className="block"><span className="mb-2 block font-semibold">Find a medicine</span><input value={q} onChange={(e) => { const v = e.target.value; setQ(v); const i = DRAWERS.findIndex(([n]) => v.trim() && n.toLowerCase().includes(v.trim().toLowerCase())); if (i >= 0) setO(i) }} placeholder="Try ORS or cough" className="h-[52px] w-full rounded-md border-2 border-[#3d2210] bg-[#fffaf0] px-4 text-lg text-[#2c180a] placeholder:text-[#6d5442]" /></label>
    <div className="cabinet mt-4">{DRAWERS.map(([n], i) => <button key={n} type="button" aria-pressed={i === o} onClick={() => setO(i)} className={`drawer ${i === o ? 'open' : ''} ${hit(n) ? 'hit' : ''}`}><span className="plate">{n}</span><i className="knob" aria-hidden="true" /></button>)}</div>
    <div className="slip" aria-live="polite"><div><b className="rz block text-2xl">{d[0]}</b>{d[1]}</div><div><b className="rz block text-2xl">{d[2]} left</b>Expiry {d[3]}</div></div>
  </div>
}

/* ---------- 3. Refill pharmacy: a blister strip you can pop ---------- */
export function Blister() {
  const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const [p, setP] = useState<Record<number, boolean>>({ 0: true, 7: true, 1: true })
  const left = 14 - Object.values(p).filter(Boolean).length, days = Math.ceil(left / 2)
  return <div>
    <div className="foil"><div className="foil-print" aria-hidden="true">{'HAR MAHINE  '.repeat(16)}</div>
      <div className="grid grid-cols-7 gap-x-1.5 gap-y-3 sm:gap-x-3">{D.map((d) => <b key={d} className="text-center text-[13px] sm:text-base">{d}</b>)}
        {Array.from({ length: 14 }, (_, i) => <button key={i} type="button" aria-pressed={!!p[i]} aria-label={`${D[i % 7]} ${i < 7 ? 'morning' : 'night'} dose`} onClick={() => setP((v) => ({ ...v, [i]: !v[i] }))} className={`bubble ${p[i] ? 'popped' : ''}`}><i className={i < 7 ? 'am' : 'pm'} /></button>)}</div>
      <p className="relative mt-4 flex justify-between text-sm font-semibold"><span>Top row: morning</span><span>Bottom row: night</span></p>
    </div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4" aria-live="polite"><p className="text-xl"><b className="text-3xl">{left}</b> tablets left, {days === 1 ? 'one day' : `${days} days`}</p><p className={`rounded-full px-5 py-3 font-bold ${left <= 6 ? 'bg-[#ff3d6e] text-[#1f0610]' : 'bg-white'}`}>{left === 0 ? 'Next strip is at your door' : left <= 6 ? 'Next strip is on its way' : 'Refill not needed yet'}</p></div>
  </div>
}

/* ---------- 4. Pharma company: real molecules you can turn ---------- */
const EL: Record<string, [string, string, number]> = { C: ['#3a4149', '#11161b', .42], H: ['#ffffff', '#c9d3da', .26], O: ['#ff7a4d', '#d93a0c', .42], N: ['#6f9bff', '#2450d8', .42] }
export function Molecule() {
  const names = Object.keys(MOLECULES), [n, setN] = useState(names[0]), ref = useRef<HTMLCanvasElement>(null), rot = useRef({ x: .35, y: 0, drag: false, px: 0, py: 0 })
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!, m = MOLECULES[n], S = 1100; cv.width = cv.height = S
    const R = Math.max(...m.a.map(([, x, y, z]) => Math.hypot(x, y, z))) + .5, quiet = still()
    let raf = 0, seen = true
    const draw = () => {
      const { x: ax, y: ay } = rot.current, cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay)
      const pt = m.a.map(([e, x, y, z]) => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cx - Z * sx, Z2 = y * sx + Z * cx, k = (S / 2 / R) * .92 * (9 / (9 - Z2 * .5)); return { e, x: S / 2 + X * k * .95, y: S / 2 + Y * k * .95, z: Z2, k } })
      g.clearRect(0, 0, S, S)
      const things = [...pt.map((p) => ({ z: p.z, f: () => { const [c1, c2, r0] = EL[p.e], r = r0 * p.k, h = g.createRadialGradient(p.x - r * .35, p.y - r * .4, r * .05, p.x, p.y, r); h.addColorStop(0, '#fff'); h.addColorStop(.25, c1); h.addColorStop(1, c2); g.fillStyle = h; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill() } })),
        ...m.b.map(([i, j, o]) => { const a = pt[i], b = pt[j]; return { z: (a.z + b.z) / 2 - .15, f: () => { const L = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L; for (const q of o === 2 ? [-.13, .13] : [0]) { const w = (o === 2 ? .12 : .17) * a.k; g.lineCap = 'round'; g.lineWidth = w; g.strokeStyle = '#8d99a3'; g.beginPath(); g.moveTo(a.x + nx * q * a.k, a.y + ny * q * a.k); g.lineTo(b.x + nx * q * b.k, b.y + ny * q * b.k); g.stroke(); g.lineWidth = w * .4; g.strokeStyle = '#e8eef2'; g.stroke() } } } })]
      things.sort((a, b) => a.z - b.z).forEach((t) => t.f())
    }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }); io.observe(cv)
    const loop = () => { raf = requestAnimationFrame(loop); if (!seen) return; if (!rot.current.drag && !quiet) rot.current.y += .006; draw() }
    loop(); return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [n])
  return <div>
    <canvas ref={ref} role="img" aria-label={`3D model of ${n}. Drag to turn it.`} className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(e) => { rot.current.drag = true; rot.current.px = e.clientX; rot.current.py = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={(e) => { const r = rot.current; if (!r.drag) return; r.y += (e.clientX - r.px) * .01; r.x += (e.clientY - r.py) * .01; r.px = e.clientX; r.py = e.clientY }} onPointerUp={() => { rot.current.drag = false }} onPointerCancel={() => { rot.current.drag = false }} />
    <div className="flex flex-wrap items-center justify-center gap-2">{names.map((x) => <button key={x} type="button" aria-pressed={x === n} onClick={() => setN(x)} className={`min-h-[46px] px-5 font-semibold ${x === n ? 'bg-[#11161b] text-white' : 'bg-white text-[#11161b]'}`}>{x}</button>)}</div>
    <p className="mt-3 text-center" aria-live="polite">{MOLECULES[n].f.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[+d])}. Drag to turn it.</p>
  </div>
}
export function BatchCheck() {
  const B: Record<string, string[]> = { 'OL-2417': ['Paracetamol 500 mg', 'Made Aug 2026', 'Expires Jul 2029', 'Released'], 'OL-1980': ['Metformin 500 mg', 'Made Mar 2026', 'Expires Feb 2028', 'Released'], 'OL-1102': ['Ibuprofen 400 mg', 'Made Jan 2024', 'Expires Dec 2025', 'Expired'] }
  const [v, setV] = useState('OL-2417'), r = B[v.trim().toUpperCase()]
  return <div><label className="block text-lg font-semibold">Batch number from the pack<input value={v} onChange={(e) => setV(e.target.value)} className="mt-2 block h-[62px] w-full border-b-[3px] border-[#11161b] bg-transparent text-3xl font-bold outline-offset-4" /></label>
    <div className="mt-3 flex flex-wrap gap-4">{Object.keys(B).map((b) => <button key={b} type="button" onClick={() => setV(b)} className="min-h-[44px] font-semibold underline underline-offset-4">{b}</button>)}</div>
    <div className="mt-5 bg-white p-6 text-lg" aria-live="polite">{r ? <><b className="text-2xl">{r[0]}</b><p className="mt-1">{r[1]}. {r[2]}.</p><p className={`mt-4 inline-block px-4 py-2 font-bold text-white ${r[3] === 'Released' ? 'bg-[#0d6b45]' : 'bg-[#b4260b]'}`}>{r[3] === 'Released' ? 'Genuine batch, tested and released' : 'Past its expiry date. Do not use.'}</p></> : <><b className="text-2xl">No batch with that number</b><p className="mt-1">Check the pack again, or call our quality team.</p></>}</div></div>
}

/* ---------- 5. Hospital pharmacy: a split-flap price board ---------- */
const FLAPS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-'
type Row = [string, string, string, string]
const BOARD: Record<string, Row[]> = {
  Tablets: [['PARACETAMOL 500', '9.80', '14.00', '420'], ['METFORMIN 500', '13.10', '18.50', '310'], ['PANTOPRAZOLE 40', '38.00', '52.00', '96'], ['CETIRIZINE 10', '11.20', '16.00', '180'], ['AMLODIPINE 5', '14.60', '21.00', '240']],
  Injections: [['CEFTRIAXONE 1G', '41.00', '58.00', '75'], ['ONDANSETRON 4MG', '8.90', '12.50', '160'], ['PANTOPRAZOLE 40', '36.50', '49.00', '88'], ['TETANUS TOXOID', '6.20', '9.00', '54'], ['HEPARIN 5000', '92.00', '128.00', '22']],
  Supplies: [['IV SET', '14.00', '22.00', '510'], ['SYRINGE 5ML', '3.10', '5.00', '980'], ['CANNULA 20G', '28.00', '42.00', '145'], ['GLOVES MEDIUM', '11.00', '16.00', '640'], ['SURGICAL MASK', '1.60', '3.00', '900']],
}
function Flap({ text, len, right = false }: { text: string; len: number; right?: boolean }) {
  const want = right ? text.padStart(len) : text.padEnd(len).slice(0, len), [now, set] = useState(want), cur = useRef(want)
  useEffect(() => {
    if (still()) { cur.current = want; set(want); return }
    const i = setInterval(() => { if (cur.current === want) { clearInterval(i); return } cur.current = [...cur.current].map((c, k) => { if (c === want[k]) return c; const a = FLAPS.indexOf(c), b = FLAPS.indexOf(want[k]), gap = (b - a + FLAPS.length) % FLAPS.length; return FLAPS[(a + (gap > 6 ? 5 : 1)) % FLAPS.length] }).join(''); set(cur.current) }, 48)
    return () => clearInterval(i)
  }, [want])
  return <span className="flaps" aria-label={text}>{[...now].map((c, i) => <i key={i} aria-hidden="true">{c}</i>)}</span>
}
export function FlapBoard() {
  const K = Object.keys(BOARD), [k, setK] = useState(K[0])
  return <div>
    <div className="mb-5 flex flex-wrap gap-2">{K.map((x) => <button key={x} type="button" aria-pressed={x === k} onClick={() => setK(x)} className={`min-h-[52px] rounded-lg px-6 text-lg font-bold ${x === k ? 'bg-[#15171a] text-[#ffd21f]' : 'bg-[#15171a]/10 text-[#15171a]'}`}>{x}</button>)}</div>
    <div className="board"><table><thead><tr><th>Medicine</th><th className="hidden md:table-cell">We buy at</th><th>You pay</th><th className="hidden sm:table-cell">In stock</th></tr></thead><tbody>{BOARD[k].map((r, i) => <tr key={i}><td><Flap text={r[0]} len={15} /></td><td className="hidden md:table-cell"><Flap text={r[1]} len={6} right /></td><td className="pay"><Flap text={r[2]} len={6} right /></td><td className="hidden sm:table-cell"><Flap text={r[3]} len={4} right /></td></tr>)}</tbody></table></div>
  </div>
}

/* ---------- 6. Ayurveda store: pressed plant sheets ---------- */
type Pt = [number, number]
const curve = (t: number): Pt => [200 + Math.sin(t * 2.2) * 26 - 10, 520 - t * 430]
function leaf(x: number, y: number, a: number, l: number, w: number, teeth = 0, fat = false) {
  const p: string[] = [], N = fat ? 26 : 12
  for (const s of [1, -1]) for (let i = 0; i <= N; i++) { const t = s === 1 ? i / N : 1 - i / N, b = (fat ? Math.pow(1 - t, .75) * (.78 + .5 * Math.sin(Math.PI * Math.min(1, t * 1.6))) : Math.sin(Math.PI * Math.pow(t, .8))) * w * (teeth && i % 2 ? 1 - teeth : 1) * s, X = x + Math.cos(a) * l * t - Math.sin(a) * b, Y = y + Math.sin(a) * l * t + Math.cos(a) * b; p.push(`${X.toFixed(1)} ${Y.toFixed(1)}`) }
  return `M${p.join('L')}Z`
}
const PLANTS = [
  { n: 'Tulsi', l: 'Ocimum tenuiflorum', use: 'Dried leaf and tea', c: '#4e6b3a' }, { n: 'Neem', l: 'Azadirachta indica', use: 'Powder, soap and oil', c: '#3f6b45' }, { n: 'Brahmi', l: 'Bacopa monnieri', use: 'Powder and hair oil', c: '#6a8446' }, { n: 'Aloe vera', l: 'Aloe barbadensis', use: 'Gel and juice', c: '#5f8a6c' },
]
function Plant({ i }: { i: number }) {
  const c = PLANTS[i].c, L: { d: string; o: number; v?: string }[] = [], extra: React.ReactNode[] = []
  const add = (x: number, y: number, a: number, l: number, w: number, teeth = 0, fat = false) => L.push({ d: leaf(x, y, a, l, w, teeth, fat), o: .72 + ((L.length * 37) % 28) / 100, v: `M${x} ${y}L${x + Math.cos(a) * l * .92} ${y + Math.sin(a) * l * .92}` })
  if (i === 0) { for (let k = 0; k < 7; k++) { const t = .16 + k * .1, [x, y] = curve(t), s = 1 - k * .09; add(x, y, -.35, 118 * s, 27 * s, .16); add(x, y, Math.PI + .35, 112 * s, 26 * s, .16) } for (let k = 0; k < 16; k++) { const [x, y] = curve(.84 + k * .014); extra.push(<circle key={k} cx={x + (k % 2 ? 7 : -7)} cy={y} r="5.5" fill="#7d4a78" opacity=".85" />) } }
  if (i === 1) { for (let b = 0; b < 4; b++) { const [x, y] = curve(.2 + b * .19), dir = b % 2 ? 1 : -1; extra.push(<path key={b} d={`M${x} ${y}q${dir * 80} ${-34} ${dir * 150} ${-22}`} stroke={c} strokeWidth="2.4" fill="none" />); for (let k = 1; k < 7; k++) { const u = k / 6, X = x + dir * 2 * u * (1 - u) * 80 + dir * u * u * 150, Y = y - 2 * u * (1 - u) * 34 - u * u * 22; add(X, Y, dir > 0 ? -1.05 : Math.PI + 1.05, 58, 11, .22); add(X, Y, dir > 0 ? .95 : Math.PI - .95, 58, 11, .22) } } }
  if (i === 2) { for (let k = 0; k < 9; k++) { const t = .08 + k * .105, [x, y] = curve(t), z = 1 - k * .05; add(x, y, -.42, 66 * z, 17 * z); add(x, y, Math.PI + .42, 66 * z, 17 * z) } [[.3, 1], [.55, -1], [.8, 1]].forEach(([t, d], k) => { const [x, y] = curve(t); extra.push(<g key={k} transform={`translate(${x + d * 56} ${y - 46})`}>{[0, 1, 2, 3, 4].map((a) => <ellipse key={a} rx="6.5" ry="12" cy="-11" transform={`rotate(${a * 72})`} fill="#e9e6f2" stroke="#8e86ab" strokeWidth=".8" />)}<circle r="4" fill="#d9a92e" /></g>, <path key={`s${k}`} d={`M${x} ${y}Q${x + d * 30} ${y - 10} ${x + d * 56} ${y - 40}`} stroke={c} strokeWidth="1.6" fill="none" />) }) }
  if (i === 3) { [[-2.72, 178, 21], [-.42, 178, 21], [-2.42, 262, 25], [-.74, 262, 25], [-2.08, 345, 28], [-1.06, 345, 28], [-1.78, 410, 30], [-1.36, 402, 30]].forEach(([a, l, w]) => add(200, 520, a, l, w, .09, true)) }
  return <svg viewBox="0 0 400 560" role="img" aria-label={`Drawing of ${PLANTS[i].n}`} className="plant">{i < 3 && <path d={`M${curve(0).join(' ')}${Array.from({ length: 30 }, (_, k) => 'L' + curve((k + 1) / 30 * (i === 0 ? 1.06 : .98)).map((v) => v.toFixed(1)).join(' ')).join('')}`} stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />}{extra.slice(0, i === 0 ? 0 : 99)}{L.map((x, k) => <g key={k}><path d={x.d} fill={c} opacity={x.o} /><path d={x.v} stroke="#eef2e4" strokeWidth="1" opacity=".55" /></g>)}{i === 0 && extra}</svg>
}
export function Herbarium() {
  const [i, setI] = useState(0), p = PLANTS[i]
  return <div className="grid gap-5 sm:grid-cols-[1fr_170px]">
    <div className="sheet"><i className="tape t1" aria-hidden="true" /><i className="tape t2" aria-hidden="true" /><div key={i} className="press"><Plant i={i} /></div><div className="tag" aria-live="polite"><b className="fl block text-2xl">{p.n}</b><span className="fl text-lg">{p.l}</span><br />{p.use}</div></div>
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-1">{PLANTS.map((x, k) => <button key={x.n} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-[56px] rounded-sm px-2 text-center font-semibold sm:text-left sm:px-4 sm:text-lg ${k === i ? 'bg-[#26315f] text-white' : 'bg-white/60 text-[#26315f]'}`}>{x.n}</button>)}</div>
  </div>
}
