'use client'
import { useEffect, useRef, useState } from 'react'

type Stage = { dispose: () => void } & Record<string, any>
/** Loads a 3D scene only on its own page, and shows a line of text if the device cannot draw it. */
function use3D(load: () => Promise<(c: HTMLCanvasElement) => Stage>) {
  const cv = useRef<HTMLCanvasElement>(null), st = useRef<Stage | null>(null), [bad, setBad] = useState(false)
  useEffect(() => { let dead = false; load().then((f) => { if (!dead && cv.current) st.current = f(cv.current) }).catch(() => !dead && setBad(true)); return () => { dead = true; st.current?.dispose(); st.current = null } }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return { cv, st, bad }
}
const Bad = () => <p className="absolute inset-x-5 bottom-10 rounded-2xl bg-white p-5 text-lg text-[#1c1033]">This device can’t show the 3D scene. Everything else on the page still works.</p>

const LINES = ['Take me after food.', 'I work nights.', 'Finish the whole strip, please.', 'Not without a prescription!', 'Check my expiry date first.', 'I hate being cut in half.', 'Keep me away from children.', 'Drink some water with me.', 'My cousin is a syrup.', 'Store me somewhere cool. I am cool.']
export function PillPlay() {
  const [n, setN] = useState(0), [say, setSay] = useState('Grab me and throw me.'), [float, setFloat] = useState(false), k = useRef(0)
  const { cv, st, bad } = use3D(async () => { const { pills } = await import('./three/pills.js'); return (c) => pills(c, { count: setN, say: () => setSay(LINES[k.current++ % LINES.length]) }) })
  const b = 'min-h-[52px] rounded-full px-6 text-lg font-bold'
  return <div className="pill-stage"><canvas ref={cv} aria-label="Pills with faces that you can grab and throw" role="img" />{bad && <Bad />}
    <div className="pill-copy"><h1 className="disp">You sneeze. We deliver.</h1><p className="mt-5 max-w-[34ch] text-xl font-medium">The friendliest chemist in the neighbourhood. Real medicines, real pharmacists, slightly silly website.</p></div>
    <p key={say} className="pill-say" aria-live="polite">{say}</p>
    <div className="pill-ctl"><button type="button" onClick={() => st.current?.more()} className={`${b} bg-[#1c1033] text-white`}>Drop more</button><button type="button" onClick={() => st.current?.shake()} className={`${b} bg-white text-[#1c1033]`}>Shake</button><button type="button" aria-pressed={float} onClick={() => { st.current?.float(!float); setFloat(!float) }} className={`${b} bg-[#ffd23f] text-[#1c1033]`}>{float ? 'Gravity on' : 'Gravity off'}</button><span className="hidden font-semibold sm:inline">{n} dropped so far</span></div>
  </div>
}

const ACTS = [['It starts with one capsule.', 'Scroll to open it.'], ['Two thousand tiny decisions.', 'Every grain is weighed, coated and counted.'], ['Made for hearts.', 'Yours, your father’s and the one you worry about.'], ['Tested down to the last strand.', 'Our lab checks each batch before it leaves.'], ['Ready at a chemist near you.', '4,000 counters in 11 states.']]
export function CapsuleStory() {
  const box = useRef<HTMLDivElement>(null), [a, setA] = useState(0)
  const prog = () => { const r = box.current?.getBoundingClientRect(); return r ? Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) : 0 }
  const { cv, bad } = use3D(async () => { const { burst } = await import('./three/burst.js'); return (c) => burst(c, { progress: prog }) })
  useEffect(() => { const f = () => { const p = prog(); setA(p < 0.1 ? 0 : p < 0.31 ? 1 : p < 0.53 ? 2 : p < 0.75 ? 3 : 4) }; f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <div ref={box} className="story"><div className="story-pin"><canvas ref={cv} role="img" aria-label="A 3D capsule that opens as you scroll" />{bad && <Bad />}
    {ACTS.map(([h, d], i) => { const H = i ? 'h2' : 'h1'; return <div key={h} className={`act ${i === a ? 'on' : ''}`} aria-hidden={i !== a}><H className="disp">{h}</H><p>{d}</p></div> })}
    <div className="dots" aria-hidden="true">{ACTS.map((_, i) => <i key={i} className={i === a ? 'on' : ''} />)}</div></div></div>
}

const SAYS: Record<string, [string, string]> = {
  hello: ['Namaste! Have a look around.', 'Drag to turn the street. Tap the shop, the scooter or the cow.'], shop: ['“Tell me what the doctor wrote.”', 'Open 8 am to 11 pm. Prescriptions checked by a registered pharmacist.'], scooter: ['Raju is on his way.', 'Free delivery within 3 km, usually in half an hour.'], cow: ['Moooo-ve over!', 'Traffic cleared. Your medicines are moving again.'], stuck: ['Delivery is stuck behind the cow.', 'Tap her to clear the road.'],
}
export function Town() {
  const [k, setK] = useState('hello'), [night, setNight] = useState(false)
  const { cv, st, bad } = use3D(async () => { const { town } = await import('./three/town.js'); return (c) => town(c, { say: setK }) })
  const b = 'min-h-[50px] rounded-2xl px-5 text-[17px] font-bold'
  return <div className={`town ${night ? 'is-night' : ''}`}><div className="town-cv"><canvas ref={cv} role="img" aria-label="A toy street with a chemist’s shop, a delivery scooter and a cow" />{bad && <Bad />}</div>
    <div className="town-copy"><h1 className="bl">The corner chemist, now on your phone</h1><p className="mt-4 max-w-[34ch] text-xl">Same shop. Same moustache. Now with home delivery.</p>
      <div key={k} className="town-say" aria-live="polite"><b>{SAYS[k][0]}</b><span>{SAYS[k][1]}</span></div>
      <div className="mt-4 flex flex-wrap gap-2.5"><button type="button" onClick={() => st.current?.act('shop')} className={`${b} bg-[#0d5c46] text-white`}>Ask the chemist</button><button type="button" onClick={() => st.current?.act('cow')} className={`${b} bg-[#ff9f1c] text-[#2a1600]`}>Move the cow</button><button type="button" aria-pressed={night} onClick={() => { st.current?.night(!night); setNight(!night) }} className={`${b} bg-white text-[#12343c]`}>{night ? 'Make it day' : 'Make it night'}</button></div></div></div>
}
