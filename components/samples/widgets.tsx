'use client'
import { useState } from 'react'

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
const Note = ({ children }: { children: React.ReactNode }) => <p className="mt-3 text-sm opacity-80">{children}</p>
function Pick<T extends string>({ label, options, value, onChange, on, off }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void; on: string; off: string }) {
  return (
    <fieldset className="mb-5"><legend className="mb-2 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">{options.map((o) => <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)} className={`min-h-[44px] border px-3.5 text-[15px] font-medium ${o === value ? on : off}`}>{o}</button>)}</div>
    </fieldset>
  )
}
function Slide({ label, min, max, step, value, onChange, show, accent }: { label: string; min: number; max: number; step: number; value: number; onChange: (n: number) => void; show: string; accent: string }) {
  return <label className="mb-5 block"><span className="flex justify-between font-semibold"><span>{label}</span><span>{show}</span></span><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="mt-3 h-6 w-full" style={{ accentColor: accent }} /></label>
}

export function ClinicBooking() {
  const T = ['Check-up', 'Cleaning', 'Root canal', 'Braces'] as const, D = ['Today', 'Tomorrow', 'Saturday'] as const, S = ['10:00', '11:30', '4:00', '6:30'] as const
  const [t, setT] = useState<(typeof T)[number]>('Check-up'), [d, setD] = useState<(typeof D)[number]>('Tomorrow'), [s, setS] = useState<(typeof S)[number]>('11:30'), [ok, setOk] = useState(false)
  const c = { on: 'rounded-full border-[#1f4fd8] bg-[#1f4fd8] text-white', off: 'rounded-full border-[#c5cfea] bg-white text-[#1b2a55]' }
  if (ok) return <div role="status"><p className="text-2xl font-bold">You’re booked</p><p className="mt-2 text-lg">{t}, {d.toLowerCase()} at {s}.</p><p className="mt-5 max-w-xs rounded-lg rounded-tl-none bg-[#dcf8c6] p-3 text-[15px]">Hi! Your {t.toLowerCase()} at Chandni Dental is confirmed for {d.toLowerCase()}, {s}. Reply 1 to change the time.</p><Note>This is the WhatsApp message a patient would get. Nothing was sent.</Note><button type="button" onClick={() => setOk(false)} className="mt-3 font-semibold underline">Try another time</button></div>
  return <div><Pick label="What do you need?" options={T} value={t} onChange={setT} {...c} /><Pick label="Which day?" options={D} value={d} onChange={setD} {...c} /><Pick label="What time?" options={S} value={s} onChange={setS} {...c} /><button type="button" onClick={() => setOk(true)} className="min-h-[50px] w-full rounded-full bg-[#1f4fd8] font-bold text-white">Book {d.toLowerCase()} at {s}</button></div>
}

export function Emi() {
  const [price, setPrice] = useState(85), [down, setDown] = useState(20), [yrs, setYrs] = useState(20)
  const p = price * 1e5 * (1 - down / 100), r = 8.5 / 1200, n = yrs * 12, emi = (p * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  return <div><Slide accent="#2d5a3d" label="Flat price" min={60} max={220} step={5} value={price} onChange={setPrice} show={price >= 100 ? `₹${(price / 100).toFixed(2)} crore` : `₹${price} lakh`} /><Slide accent="#2d5a3d" label="Down payment" min={10} max={60} step={5} value={down} onChange={setDown} show={`${down}%`} /><Slide accent="#2d5a3d" label="Loan period" min={5} max={30} step={1} value={yrs} onChange={setYrs} show={`${yrs} years`} />
    <p aria-live="polite" className="border-t border-current/20 pt-5">Monthly EMI<br /><b className="wide text-4xl">{inr(emi)}</b></p><Note>Worked out at a sample interest rate of 8.5% a year.</Note></div>
}

export function Batches() {
  const G = ['Class 9–10', 'JEE', 'NEET', 'CUET'] as const, M = ['Morning', 'Evening', 'Weekend'] as const
  const [g, setG] = useState<(typeof G)[number]>('JEE'), [m, setM] = useState<(typeof M)[number]>('Evening')
  const fee = { 'Class 9–10': 24000, JEE: 68000, NEET: 72000, CUET: 32000 }[g] * (m === 'Weekend' ? 0.75 : 1)
  const time = { Morning: 'Mon to Fri, 7 to 9 AM', Evening: 'Mon to Fri, 5 to 7 PM', Weekend: 'Sat and Sun, 9 AM to 1 PM' }[m]
  const c = { on: 'border-[#131b46] bg-[#131b46] text-white', off: 'border-[#131b46]/30 bg-white text-[#131b46]' }
  return <div><Pick label="Preparing for" options={G} value={g} onChange={setG} {...c} /><Pick label="Best time" options={M} value={m} onChange={setM} {...c} /><div aria-live="polite" className="border-t-2 border-[#131b46] pt-4"><p className="text-lg font-bold">{g}, {m.toLowerCase()} batch</p><p>{time}</p><p className="wide mt-2 text-3xl font-extrabold">{inr(fee)} <span className="text-base font-medium">a year</span></p></div><Note>Sample fees and timings.</Note></div>
}

export function PharmacyOrder() {
  const N = ['Monthly refill', 'New prescription', 'Daily essentials'] as const, S = ['Within 2 hours', 'This evening', 'Pick up in store'] as const
  const [n, setN] = useState<(typeof N)[number]>('Monthly refill'), [s, setS] = useState<(typeof S)[number]>('This evening'), [remind, setRemind] = useState(true), [ok, setOk] = useState(false)
  const c = { on: 'rounded-xl border-[#4b2bbf] bg-[#4b2bbf] text-white', off: 'rounded-xl border-[#4b2bbf]/30 bg-white text-[#2a1870]' }
  const next = { 'Monthly refill': 'Your usual medicines are being packed.', 'New prescription': 'Send a photo of your prescription here. Our pharmacist checks it before packing.', 'Daily essentials': 'Send your list here and we will confirm the total.' }[n]
  if (ok) return <div role="status"><p className="text-2xl font-bold">Order received</p><p className="mt-5 max-w-sm rounded-lg rounded-tl-none bg-[#dcf8c6] p-3 text-[15px]">Hi! {next} {s === 'Pick up in store' ? 'We will message you when it is ready to collect.' : `Delivery: ${s.toLowerCase()}.`}{remind && ' We will remind you 3 days before you run out.'}</p><Note>This is the WhatsApp message a customer would get. Nothing was sent.</Note><button type="button" onClick={() => setOk(false)} className="mt-3 font-semibold underline">Start again</button></div>
  return <div><Pick label="What do you need?" options={N} value={n} onChange={setN} {...c} /><Pick label="When?" options={S} value={s} onChange={setS} {...c} /><label className="mb-5 flex min-h-[44px] items-center gap-3 font-medium"><input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} className="h-5 w-5" style={{ accentColor: '#4b2bbf' }} />Remind me before I run out</label><button type="button" onClick={() => setOk(true)} className="min-h-[50px] w-full rounded-xl bg-[#4b2bbf] font-bold text-white">Place order</button><Note>Prescription medicines are packed only after a pharmacist checks the prescription.</Note></div>
}

const STOCK = [['Bandage rolls', 'Box of 24', 480], ['Digital thermometer', 'Box of 10', 1150], ['ORS sachets', 'Box of 50', 900], ['Hand sanitiser 100 ml', 'Box of 48', 1680]] as const
export function Wholesale() {
  const [q, setQ] = useState<Record<string, number>>({ 'ORS sachets': 10, 'Bandage rolls': 4 })
  const set = (n: string, v: number) => setQ((x) => ({ ...x, [n]: Math.max(0, Math.min(500, v || 0)) }))
  const total = STOCK.reduce((s, [n, , p]) => s + (q[n] || 0) * p, 0), free = STOCK.reduce((s, [n]) => s + Math.floor((q[n] || 0) / 10), 0)
  return <div><ul>{STOCK.map(([n, d, p]) => { const f = Math.floor((q[n] || 0) / 10); return <li key={n} className="flex items-center gap-4 border-b border-[#1d2b36]/15 py-3"><div className="min-w-0 flex-1"><p className="font-bold">{n}</p><p className="text-[15px]">{d}, {inr(p)}{f > 0 && <b className="text-[#b8430a]"> + {f} free</b>}</p></div><input type="number" min={0} max={500} value={q[n] || 0} onChange={(e) => set(n, +e.target.value)} aria-label={`Boxes of ${n}`} className="h-11 w-20 rounded-md border border-[#1d2b36]/35 px-2 text-center text-lg font-bold" /></li> })}</ul><div aria-live="polite" className="mt-5 flex items-end justify-between"><p>{free} free {free === 1 ? 'box' : 'boxes'} on the 10+1 scheme</p><p className="wide text-3xl font-extrabold">{inr(total)}</p></div><Note>Sample items and prices, before GST.</Note></div>
}

const MENU = [['Paneer tikka', 'Charred, with mint chutney', 280], ['Dal makhani', 'Cooked overnight', 260], ['Butter chicken', 'Our best seller', 380], ['Garlic naan', 'From the tandoor', 70], ['Gulab jamun', 'Two pieces', 110]] as const
export function Menu() {
  const [q, setQ] = useState<Record<string, number>>({ 'Paneer tikka': 1, 'Garlic naan': 2 })
  const add = (n: string, d: number) => setQ((v) => ({ ...v, [n]: Math.max(0, (v[n] || 0) + d) }))
  const total = MENU.reduce((s, [n, , p]) => s + (q[n] || 0) * p, 0)
  const b = 'grid h-11 w-11 place-items-center rounded-full border border-[#f2a900] text-xl font-bold'
  return <div><ul>{MENU.map(([n, d, p]) => <li key={n} className="flex items-center gap-3 border-b border-white/20 py-3"><div className="min-w-0 flex-1"><p className="text-lg font-bold">{n}</p><p className="text-[15px] opacity-85">{d}, {inr(p)}</p></div><button type="button" className={b} onClick={() => add(n, -1)} aria-label={`Remove one ${n}`}>−</button><span className="w-5 text-center font-bold">{q[n] || 0}</span><button type="button" className={b} onClick={() => add(n, 1)} aria-label={`Add one ${n}`}>+</button></li>)}</ul><p aria-live="polite" className="wide mt-5 flex justify-between text-2xl font-extrabold"><span>Your order</span><span>{inr(total)}</span></p><Note>Sample menu. On a real site this goes to payment or WhatsApp.</Note></div>
}

export function GoldPrice() {
  const K = ['22K', '18K', '14K'] as const
  const [k, setK] = useState<(typeof K)[number]>('22K'), [w, setW] = useState(12), [mk, setMk] = useState(12)
  const rate = { '22K': 10000, '18K': 8180, '14K': 6360 }[k], gold = rate * w, making = gold * (mk / 100), gst = (gold + making) * 0.03
  const c = { on: 'border-[#4a1238] bg-[#4a1238] text-white', off: 'border-[#4a1238]/35 text-[#4a1238]' }
  return <div><Pick label="Purity" options={K} value={k} onChange={setK} {...c} /><Slide accent="#4a1238" label="Weight" min={2} max={60} step={1} value={w} onChange={setW} show={`${w} g`} /><Slide accent="#4a1238" label="Making charge" min={6} max={25} step={1} value={mk} onChange={setMk} show={`${mk}%`} /><dl aria-live="polite" className="border-t border-[#4a1238]/30 pt-4">{[['Gold', gold], ['Making', making], ['GST at 3%', gst]].map(([l, v]) => <div key={l as string} className="flex justify-between py-1"><dt>{l}</dt><dd>{inr(v as number)}</dd></div>)}<div className="flex justify-between pt-2 text-2xl font-bold"><dt>Total</dt><dd>{inr(gold + making + gst)}</dd></div></dl><Note>Uses a sample gold rate, not today’s.</Note></div>
}

export function RoofEstimate() {
  const M = ['Asphalt', 'Metal', 'Tile'] as const
  const [m, setM] = useState<(typeof M)[number]>('Asphalt'), [a, setA] = useState(2000)
  const [lo, hi] = { Asphalt: [4.5, 7], Metal: [9, 14], Tile: [11, 18] }[m]
  const c = { on: 'border-[#c4472b] bg-[#c4472b] text-white', off: 'border-[#26323b]/30 bg-white text-[#26323b]' }
  return <div><Pick label="Roof type" options={M} value={m} onChange={setM} {...c} /><Slide accent="#c4472b" label="Roof size" min={1000} max={4500} step={100} value={a} onChange={setA} show={`${a.toLocaleString('en-US')} sq ft`} /><p aria-live="polite" className="border-t border-[#26323b]/20 pt-5">Rough estimate<br /><b className="wide text-3xl sm:text-4xl">{usd(a * lo)} to {usd(a * hi)}</b></p><Note>Sample prices. A real site would use yours.</Note></div>
}
