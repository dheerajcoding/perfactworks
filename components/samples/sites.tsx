import type { SampleSlug } from './list'
import { Batches, ClinicBooking, Emi, GoldPrice, Menu, PharmacyOrder, RoofEstimate, Wholesale } from './widgets'

const wrap = 'mx-auto w-full max-w-[1160px] px-5 md:px-8'
function Nav({ name, links, className, cta, btn }: { name: React.ReactNode; links: string[]; className?: string; cta: string; btn: string }) {
  return <div className={`${wrap} flex h-20 items-center justify-between gap-4 ${className}`}><span className="text-lg font-extrabold leading-tight sm:text-xl">{name}</span><span className="hidden gap-7 md:flex">{links.map((l) => <span key={l}>{l}</span>)}</span><a href="#try" className={`inline-flex min-h-[44px] flex-none items-center whitespace-nowrap px-4 text-[15px] font-bold ${btn}`}>{cta}</a></div>
}

function Clinic() {
  return <div className="bg-white text-[#1b2a55]">
    <Nav name="Chandni Dental" links={['Treatments', 'Our dentists', 'Fees']} cta="Book a visit" btn="rounded-full bg-[#1f4fd8] text-white" />
    <div className={`${wrap} grid items-center gap-10 pb-16 pt-6 lg:grid-cols-2`}>
      <div><h1 className="wide text-[clamp(38px,5.4vw,68px)] font-extrabold leading-[1.02]">The dentist you won’t put off</h1><p className="mt-5 max-w-md text-lg">Gentle care, clear fees before we start, and evening slots after work.</p><a href="#try" className="mt-7 inline-flex min-h-[50px] items-center rounded-full bg-[#1f4fd8] px-7 font-bold text-white">Pick a time</a></div>
      <svg viewBox="0 0 520 420" className="w-full" aria-hidden="true"><rect width="520" height="420" rx="210" fill="#ffd9d6" /><path d="M260 92c-34-26-112-22-122 48-6 44 18 70 26 112 8 44 12 96 40 96 30 0 22-92 56-92s26 92 56 92c28 0 32-52 40-96 8-42 32-68 26-112-10-70-88-74-122-48z" fill="#fff" /><path d="M176 150c4-22 20-32 38-32" stroke="#c9d6ff" strokeWidth="12" strokeLinecap="round" fill="none" /><path d="M222 208q38 34 76 0" stroke="#1f4fd8" strokeWidth="9" strokeLinecap="round" fill="none" /><g className="m-blink"><circle cx="224" cy="172" r="8" fill="#1f4fd8" /><circle cx="296" cy="172" r="8" fill="#1f4fd8" /></g></svg>
    </div>
    <div id="try" className="bg-[#eaf0ff] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">Book without calling</h2><p className="mt-3 max-w-sm text-lg">Choose a slot. You’ll get a WhatsApp confirmation in seconds.</p></div><div className="rounded-3xl bg-white p-6 sm:p-8"><ClinicBooking /></div></div></div>
    <div className={`${wrap} py-16`}><h2 className="wide text-3xl font-extrabold">Fees, before you sit down</h2><ul className="mt-6">{[['Check-up and X-ray', '₹500'], ['Cleaning', '₹1,200'], ['Root canal with crown', '₹8,500'], ['Clear aligners', 'from ₹65,000']].map(([a, b]) => <li key={a} className="flex justify-between border-b border-[#c5cfea] py-4 text-lg"><span>{a}</span><b>{b}</b></li>)}</ul></div>
  </div>
}

function RealEstate() {
  const floors = Array.from({ length: 9 }), bays = Array.from({ length: 5 })
  return <div className="bg-[#dfe8d5] text-[#1d3a28]">
    <Nav name="Neem Court" links={['Flats', 'Location', 'Floor plans']} cta="Visit the site" btn="bg-[#1d3a28] text-white" />
    <div className={`${wrap} grid gap-8 lg:grid-cols-[1.2fr_0.8fr]`}>
      <div className="self-center pb-6 lg:pb-16"><h1 className="wide text-[clamp(42px,6.6vw,88px)] font-extrabold leading-[0.96]">Forty flats around one old neem tree</h1><p className="mt-6 max-w-md text-xl">2 and 3 BHK homes with cross-ventilation, a real courtyard and no shared walls.</p><p className="mt-6 text-lg font-bold">From ₹85 lakh. Ready to move in.</p></div>
      <svg viewBox="0 0 400 520" className="w-full self-end" aria-hidden="true"><circle cx="318" cy="92" r="46" fill="#f3b94d" /><rect x="70" y="60" width="230" height="460" fill="#c96f4a" />{floors.map((_, f) => bays.map((_, b) => <rect key={`${f}${b}`} x={86 + b * 42} y={80 + f * 48} width="28" height="30" fill={(f * 3 + b * 5) % 7 === 0 ? '#ffe2a0' : '#7d3b27'} className={(f * 3 + b * 5) % 4 === 1 ? 'm-window' : undefined} style={{ animationDelay: `${((f * 5 + b * 3) % 11) * 0.8}s` }} />))}<path d="M300 520V400" stroke="#4d3423" strokeWidth="16" /><circle cx="300" cy="372" r="66" fill="#2d5a3d" /><circle cx="250" cy="408" r="44" fill="#3a7350" /><circle cx="348" cy="410" r="46" fill="#3a7350" /></svg>
    </div>
    <div id="try" className="bg-[#1d3a28] py-16 text-white"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">Can we afford it?</h2><p className="mt-3 max-w-sm text-lg opacity-90">Move the sliders to see your monthly payment.</p></div><div className="bg-[#f4f7ef] p-6 text-[#1d3a28] sm:p-8"><Emi /></div></div></div>
    <div className={`${wrap} grid gap-8 py-16 md:grid-cols-3`}>{[['Metro', '9 minutes on foot'], ['School', 'Two within 1 km'], ['Hospital', '6 minutes by car']].map(([a, b]) => <p key={a} className="text-2xl font-bold">{a}<br /><span className="text-lg font-normal">{b}</span></p>)}</div>
  </div>
}

function Coaching() {
  return <div className="bg-[#ffd21f] text-[#131b46]">
    <Nav name="Medha Classes" links={['Courses', 'Teachers', 'Free test']} cta="Find a batch" btn="bg-[#131b46] text-white" />
    <div className={`${wrap} pb-14 pt-8`}><h1 className="wide text-[clamp(46px,9vw,124px)] font-extrabold leading-[0.9]">Thirty in a class. Not three hundred.</h1><div className="mt-8 grid gap-8 md:grid-cols-2"><p className="max-w-md text-xl font-medium">JEE, NEET, CUET and school maths, with a teacher who knows your child’s name.</p><svg viewBox="0 0 560 150" className="w-full" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <g key={i} transform={`translate(${28 + (i % 10) * 55} ${22 + Math.floor(i / 10) * 50})`}><g className="m-hop" style={{ animationDelay: `${(i % 10) * 0.09}s` }}><circle r="11" fill={i === 13 ? '#e8432e' : '#131b46'} /><path d="M-17 26a17 13 0 0 1 34 0z" fill={i === 13 ? '#e8432e' : '#131b46'} /></g></g>)}</svg></div></div>
    <div id="try" className="bg-white py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">Find your batch</h2><p className="mt-3 max-w-sm text-lg">Timings and full fees, with nothing hidden until the office visit.</p></div><div><Batches /></div></div></div>
    <div className={`${wrap} py-16`}><h2 className="wide text-3xl font-extrabold">Every Sunday, parents get this on WhatsApp</h2><p className="mt-5 max-w-md rounded-lg rounded-tl-none bg-[#dcf8c6] p-4 text-lg">Aarav attended 5 of 5 classes this week. Test score: 78 out of 100, up from 71. Needs practice in rotational motion.</p></div>
  </div>
}

function Restaurant() {
  return <div className="bg-[#5b1220] text-[#fff3dc]">
    <Nav name="Tandoor Gali" links={['Menu', 'Book a table', 'Find us']} cta="Order now" btn="rounded-full bg-[#f2a900] text-[#3a0a13]" />
    <div className={`${wrap} grid items-center gap-8 pb-14 lg:grid-cols-[0.95fr_1.05fr]`}>
      <svg viewBox="0 0 460 460" className="order-2 mx-auto w-full max-w-[460px] lg:order-1" aria-hidden="true"><circle cx="230" cy="230" r="222" fill="#c98b4e" /><circle cx="230" cy="230" r="200" fill="#e0a868" /><circle cx="150" cy="150" r="66" fill="#fff3dc" /><circle cx="150" cy="150" r="54" fill="#d9541e" /><circle cx="135" cy="138" r="11" fill="#fff3dc" /><circle cx="168" cy="160" r="9" fill="#7fae3b" /><circle cx="312" cy="146" r="62" fill="#fff3dc" /><circle cx="312" cy="146" r="50" fill="#5a2a18" /><path d="M285 146q27-20 54 0" stroke="#fff3dc" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M118 268c70-40 176-34 220 14 26 60-60 122-138 108-76-14-128-82-82-122z" fill="#f6d99a" /><g fill="#a8632a"><circle cx="176" cy="300" r="10" /><circle cx="232" cy="284" r="13" /><circle cx="272" cy="334" r="10" /><circle cx="208" cy="350" r="12" /></g><g fill="none" stroke="#fff3dc" strokeWidth="7" strokeLinecap="round">{[120, 150, 180].map((x, i) => <path key={x} className="m-steam" style={{ animationDelay: `${i * 0.6}s` }} d={`M${x} 104q-14-18 0-36t0-36`} />)}</g></svg>
      <div className="order-1 lg:order-2"><h1 className="wide text-[clamp(44px,7vw,92px)] font-extrabold leading-[0.94] text-[#f2a900]">Straight off the coals</h1><p className="mt-6 max-w-md text-xl">Clay-oven kebabs, black dal that cooks all night, and naan that never waits.</p></div>
    </div>
    <div id="try" className="bg-[#3a0a13] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className="wide text-4xl font-extrabold">Order direct</h2><p className="mt-3 max-w-xs text-lg opacity-90">Same kitchen, lower price than the delivery apps.</p></div><Menu /></div></div>
    <div className={`${wrap} py-14 text-2xl font-bold`}>Open every day, noon to midnight.</div>
  </div>
}

function Jewellery() {
  const serif = { fontFamily: 'Georgia, "Times New Roman", serif' }
  return <div className="bg-[#f6e3e4] text-[#4a1238]">
    <Nav name={<span style={serif} className="text-2xl font-normal">Ratnika</span>} links={['Bridal', 'Everyday', 'Gold rate']} cta="Visit the store" btn="border border-[#4a1238]" />
    <div className={`${wrap} grid items-center gap-6 pb-16 lg:grid-cols-2`}>
      <h1 style={serif} className="text-[clamp(44px,6.4vw,86px)] leading-[1]">Made for the wedding. Worn for forty years.</h1>
      <svg viewBox="0 0 520 440" className="w-full" aria-hidden="true"><g className="m-swing"><path d="M70 40C80 280 180 380 260 380S440 280 450 40" fill="none" stroke="#b8792c" strokeWidth="5" />{Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * Math.PI, x = 260 - Math.cos(t) * 178, y = 96 + Math.sin(t) * 268; const r = 9 + Math.sin(t) * 12; return <g key={i}><circle cx={x} cy={y} r={r} fill="#d99a3d" /><circle cx={x} cy={y} r={r * 0.5} fill={i % 2 ? '#0f6b52' : '#a3123f'} /></g> })}<path d="M260 364l32 40-32 36-32-36z" fill="#a3123f" stroke="#d99a3d" strokeWidth="6" /></g></svg>
    </div>
    <div id="try" className="bg-white py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 style={serif} className="text-4xl">What you pay, line by line</h2><p className="mt-3 max-w-sm text-lg">Gold, making and tax shown separately, for every piece in the store.</p></div><GoldPrice /></div></div>
    <div className={`${wrap} py-14`}><p style={serif} className="max-w-3xl text-3xl leading-snug">Every piece is BIS hallmarked, and we buy back what we sell.</p></div>
  </div>
}

function HomeServices() {
  return <div className="bg-[#eef1f3] text-[#26323b]">
    <Nav name="Hometown Roof Co." links={['Repairs', 'New roofs', 'Storm damage']} cta="Free inspection" btn="bg-[#c4472b] text-white" />
    <div className="relative overflow-hidden bg-[#8fb8cc]"><div className={`${wrap} relative z-10 pb-[300px] pt-14 sm:pb-[340px]`}><h1 className="wide max-w-4xl text-[clamp(42px,6.6vw,86px)] font-extrabold leading-[0.96] text-[#16222b]">Leak today? Dry by tonight.</h1><p className="mt-5 max-w-md text-xl text-[#16222b]">Licensed local roofers. We answer the phone, even on Sundays.</p></div>
      <svg viewBox="0 0 1200 330" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[300px] w-full overflow-visible sm:h-[340px]" aria-hidden="true"><g stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round">{Array.from({ length: 26 }, (_, i) => <path key={i} className="m-rain" style={{ animationDelay: `${-((i * 7) % 13) / 10}s` }} d={`M${20 + i * 46} ${-240 + ((i * 53) % 120)}l-7 26`} />)}</g><path d="M0 330V250L300 60 620 250V330z" fill="#c4472b" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${265 - i * 45} ${84 + i * 28}H${340 + i * 47}`} stroke="#9d3520" strokeWidth="5" />)}<path d="M560 330V270L820 110l260 160v60z" fill="#26323b" /><rect x="920" y="112" width="46" height="118" fill="#9d3520" /><rect x="770" y="240" width="100" height="90" fill="#ffe2a0" /><path d="M820 240v90M770 284h100" stroke="#26323b" strokeWidth="6" /></svg></div>
    <div id="try" className="py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">What will it cost?</h2><p className="mt-3 max-w-sm text-lg">Get a rough number now. We confirm it after a free inspection.</p></div><div className="bg-white p-6 sm:p-8"><RoofEstimate /></div></div></div>
  </div>
}

function Pharmacy() {
  const caps = [[96, 96, -28, '#4b2bbf', '#fff'], [300, 70, 24, '#ff7d6b', '#fff'], [430, 180, -12, '#13b38b', '#fff'], [170, 236, 38, '#ffc83d', '#fff'], [340, 280, -34, '#4b2bbf', '#ffc83d'], [80, 350, 12, '#13b38b', '#fff'], [450, 370, 30, '#ff7d6b', '#fff']] as const
  return <div className="bg-[#e4dcff] text-[#2a1870]">
    <Nav name="Arogya Chemist" links={['Medicines', 'Baby care', 'Health devices']} cta="Order now" btn="rounded-xl bg-[#4b2bbf] text-white" />
    <div className={`${wrap} grid items-center gap-8 pb-16 pt-4 lg:grid-cols-2`}>
      <div><h1 className="wide text-[clamp(40px,6vw,80px)] font-extrabold leading-[0.98]">Never run out of your medicines</h1><p className="mt-6 max-w-md text-xl">Send your prescription on WhatsApp. We pack it, check it and bring it to your door.</p><p className="mt-6 text-lg font-bold">Open 8 AM to 11 PM, every day</p></div>
      <svg viewBox="0 0 540 440" className="w-full" aria-hidden="true">{caps.map(([x, y, r, a, b], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><g className="m-float" style={{ animationDelay: `${-i * 0.7}s` }}><path d="M0-32H-34a32 32 0 0 0 0 64H0z" fill={a} /><path d="M0-32H34a32 32 0 0 1 0 64H0z" fill={b} /><path d="M-38-16H26" stroke="#fff" strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" /></g></g>)}<g className="m-pulse"><circle cx="250" cy="176" r="50" fill="#fff" /><path d="M250 148v56M222 176h56" stroke="#13b38b" strokeWidth="17" strokeLinecap="round" /></g></svg>
    </div>
    <div id="try" className="bg-white py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">Order in three taps</h2><p className="mt-3 max-w-sm text-lg">No app to download. We confirm the price before we pack.</p></div><PharmacyOrder /></div></div>
    <div className={`${wrap} grid gap-8 py-16 text-2xl font-bold md:grid-cols-3`}><p>Checked by a registered pharmacist</p><p>A proper bill with batch and expiry</p><p>Free delivery nearby</p></div>
  </div>
}

function MedicineWholesale() {
  return <div className="bg-[#eceff1] text-[#1d2b36]">
    <Nav name="Setu Pharma Supply" links={['Catalogue', 'Schemes', 'Track an order']} cta="Order stock" btn="rounded-md bg-[#f26a1b] text-[#1d2b36]" />
    <div className={`${wrap} pt-8`}><h1 className="wide max-w-5xl text-[clamp(40px,7vw,96px)] font-extrabold leading-[0.95]">Order by midnight. On your shelf by ten.</h1><p className="mt-6 max-w-lg text-xl">Stock for chemists and clinics, with every scheme applied for you.</p></div>
    <svg viewBox="0 0 1160 230" className="mt-8 block w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect y="196" width="1160" height="34" fill="#1d2b36" /><path className="m-dash" d="M0 213H1160" stroke="#fff" strokeWidth="4" strokeDasharray="36 28" /><g className="m-drive"><rect x="300" y="40" width="310" height="132" rx="6" fill="#f26a1b" /><path d="M618 82h70l48 50v40H618z" fill="#fff" /><path d="M640 98h42l30 34h-72z" fill="#9fc6d8" /><path d="M430 106h50M455 81v50" stroke="#fff" strokeWidth="14" /><g fill="#1d2b36"><circle cx="370" cy="178" r="26" /><circle cx="540" cy="178" r="26" /><circle cx="684" cy="178" r="26" /></g><g fill="#eceff1"><circle cx="370" cy="178" r="10" /><circle cx="540" cy="178" r="10" /><circle cx="684" cy="178" r="10" /></g></g></svg>
    <div id="try" className="bg-white py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className="wide text-4xl font-extrabold">Build your order</h2><p className="mt-3 max-w-sm text-lg">Change the number of boxes. Buy ten of anything and one is free.</p></div><Wholesale /></div></div>
    <div className={`${wrap} py-16`}><h2 className="wide text-3xl font-extrabold">Near-expiry stock, sorted before it costs you</h2><p className="mt-3 max-w-xl text-lg">Every batch is tracked. You get a message 90 days before anything on your shelf expires.</p></div>
  </div>
}

export const SITES: Record<SampleSlug, () => React.JSX.Element> = { clinic: Clinic, pharmacy: Pharmacy, 'medicine-wholesale': MedicineWholesale, 'real-estate': RealEstate, coaching: Coaching, restaurant: Restaurant, jewellery: Jewellery, 'home-services': HomeServices }
