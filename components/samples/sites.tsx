import Link from 'next/link'
import { PharmaStory, PlayfulChemist, ToyTown } from './play'
import type { SampleSlug } from './list'
import { AyurvedaStore, HeritageChemist, HospitalPharmacy, NightChemist, PharmaCompany, RefillPharmacy } from './pharma'
import { QR } from '../pharmacy/qr'
import { Batches, ClinicBooking, Emi, GoldPrice, Menu, PharmacyOrder, RoofEstimate, Wholesale } from './widgets'

// Each sample is built around the document its trade already trusts: a dental chart, a floor plan,
// a medicine card, an order sheet, a timetable, a menu, a hallmark certificate, an inspection report.
const wrap = 'mx-auto w-full max-w-[1160px] px-5 md:px-8'
const h2 = 'text-[clamp(28px,3.4vw,42px)] leading-[1.12]'
function Nav({ name, links, cta, btn, serif = false }: { name: string; links: string[]; cta: string; btn: string; serif?: boolean }) {
  return <div className={`${wrap} flex h-[76px] items-center gap-8`}><Link href="/" title="PerfactWorks home" className={`mr-auto text-lg font-bold leading-tight sm:text-xl ${serif ? 'sf !text-2xl' : ''}`}>{name}</Link>{links.map((l, i) => <a key={l} href="#try" data-sec={i + 1} className="hidden text-[15px] underline-offset-8 hover:underline md:block">{l}</a>)}<a href="#try" className={`inline-flex min-h-[44px] flex-none items-center whitespace-nowrap px-4 text-[15px] font-semibold ${btn}`}>{cta}</a></div>
}

function Clinic() {
  const mark: Record<string, string> = { '14': '#b9502f', '26': '#24476b', '37': '#b9502f' }
  const row = (nums: number[], y: number, up: boolean) => nums.map((n, i) => { const t = (i - 7.5) / 7.5, x = 300 + (i - 7.5) * 35, dy = t * t * 62 * (up ? 1 : -1), w = Math.abs(i - 7.5) > 4 ? 31 : 26, c = mark[n]; return <g key={n} transform={`translate(${x} ${y + dy})`}><path d={up ? `M${-w / 2} 22V2q0-14 ${w / 2}-14t${w / 2} 14v20q${-w / 4} 8 ${-w / 2} 1t${-w / 2}-1z` : `M${-w / 2}-22V-2q0 14 ${w / 2} 14t${w / 2}-14v-20q${-w / 4}-8 ${-w / 2}-1t${-w / 2} 1z`} fill={c || '#fff'} stroke={c || '#1c2f42'} strokeWidth="1.6" /><text y={up ? -22 : 32} textAnchor="middle" fontSize="12" fill="#1c2f42">{n}</text></g> })
  return <div className="bg-white text-[#1c2f42]">
    <Nav name="Chandni Dental" links={['Treatments', 'Fees', 'Dentists']} cta="Book a visit" btn="rounded bg-[#24476b] text-white" />
    <div className="border-t border-[#b9c7d6] bg-[#eef3f7]"><div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-[0.85fr_1.15fr]`}>
      <div><h1 className="text-[clamp(38px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em]">See what needs doing, and what it costs</h1><p className="mt-6 max-w-md text-lg">After your check-up you get this chart, the reason for each treatment and a fixed fee. You decide what to do first.</p></div>
      <div className="bg-white p-4 sm:p-6"><svg viewBox="0 0 600 330" className="w-full" role="img" aria-label="Sample dental chart with three teeth marked">{row([18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28], 62, true)}{row([48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38], 270, false)}</svg>
        <ul className="border-t border-[#b9c7d6] text-[15px]">{[['14', 'Filling', '₹1,400'], ['26', 'Watch, no treatment now', '₹0'], ['37', 'Filling', '₹1,400']].map(([n, t, p]) => <li key={n} className="flex items-center gap-3 border-b border-[#dbe3ea] py-2.5"><i className="h-3 w-3" style={{ background: mark[n] }} /><b>Tooth {n}</b><span>{t}</span><b className="ml-auto">{p}</b></li>)}</ul></div>
    </div></div>
    <div id="try" className={`${wrap} grid gap-10 py-16 lg:grid-cols-2`}><div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Choose your own time</h2><p className="mt-3 max-w-sm text-lg">Evening slots every weekday. Confirmation comes on WhatsApp.</p></div><ClinicBooking /></div>
  </div>
}

function Pharmacy() {
  const stock = [['Paracetamol 500 mg', 'Strip of 15', 142], ['Cetirizine 10 mg', 'Strip of 10', 36], ['ORS sachet', '21 g', 88], ['Pantoprazole 40 mg', 'Strip of 15', 12], ['Vitamin C 500 mg', 'Strip of 15', 57], ['Digital thermometer', 'One piece', 9]]
  return <div className="bg-white text-[#12312b]">
    <Nav name="Arogya Chemist" links={['Our licence', 'Medicine stock', 'Refills']} cta="Send prescription" btn="rounded bg-[#0b6b57] text-white" />
    <div className="border-t border-[#c5d3cf]"><div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-20`}>
      <div><h1 className="text-[clamp(38px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em]">Checked by a pharmacist. Delivered today.</h1><p className="mt-6 max-w-md text-lg text-[#3c554e]">Send a photo of your prescription. We confirm the price, batch and expiry before you pay.</p></div>
      <div className="overflow-hidden rounded border-2 border-[#12312b]"><div className="flex flex-wrap justify-between gap-2 bg-[#0b6b57] px-5 py-4 text-lg font-semibold text-white"><span>Medicine card</span><span>Refill due 14 Jan</span></div><table className="w-full text-left"><thead><tr className="text-sm">{['Medicine', 'Morning', 'Noon', 'Night'].map((x) => <th key={x} className="px-5 pt-4 font-medium">{x}</th>)}</tr></thead><tbody className="text-lg">{[['Tablet A', '1', '–', '1'], ['Tablet B', '–', '1', '–'], ['Capsule C', '1', '–', '–']].map((r) => <tr key={r[0]}>{r.map((x, i) => <td key={i} className={`px-5 py-2 ${i ? '' : 'font-semibold'}`}>{x}</td>)}</tr>)}</tbody></table><p className="mt-3 border-t border-[#c5d3cf] px-5 py-4">Checked by the pharmacist, 6:10 PM<br /><b>Out for delivery, arriving by 7:30 PM</b></p></div>
    </div></div>
    <div className="bg-[#eef4f2] py-16"><div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
      <div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Our licence</h2><dl className="mt-5 text-[17px]">{[['Drug licence', 'SAMPLE-20B-0000'], ['Licence holder', 'A. Verma'], ['Pharmacist', 'N. Siddiqui'], ['Registration', 'SAMPLE-00000'], ['Premises', 'Shop 4, Sample Market, Lucknow']].map(([a, b]) => <div key={a} className="flex justify-between gap-6 border-t border-[#b4c8c1] py-3"><dt>{a}</dt><dd className="text-right font-semibold">{b}</dd></div>)}</dl><div className="mt-5 flex items-center gap-4"><svg viewBox={`-2 -2 ${QR.size + 4} ${QR.size + 4}`} className="h-24 w-24 bg-white" role="img" aria-label="QR code for this website"><path d={QR.d} fill="#12312b" /></svg><p className="max-w-[24ch]">Scan at our counter to open this page.</p></div></div>
      <div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Medicine stock</h2><p className="mt-1">Updated this week</p><ul className="mt-4 text-[17px]">{stock.map(([n, p, q]) => <li key={n} className="flex gap-4 border-t border-[#b4c8c1] py-3"><b className="font-semibold">{n}</b><span className="hidden sm:inline">{p}</span><b className="ml-auto">{q} in stock</b></li>)}</ul></div>
    </div></div>
    <div id="try" className={`${wrap} grid gap-10 py-16 lg:grid-cols-2`}><div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Order or refill</h2><p className="mt-3 max-w-sm text-lg">We confirm the total before we pack anything.</p></div><PharmacyOrder /></div>
  </div>
}

function MedicineWholesale() {
  const rows = [['Bandage rolls', 'BR-0418', '11/2028', 480, '10+1'], ['Digital thermometer', 'TH-0457', 'None', 1150, 'None'], ['ORS sachets', 'OR-0925', '11/2028', 900, '10+1'], ['Hand sanitiser 100 ml', 'HS-2210', '03/2028', 1680, '10+1'], ['Surgical gloves', 'SG-1183', '07/2029', 390, '20+3']]
  return <div className="bg-white text-[#1c232b]">
    <Nav name="Setu Pharma Supply" links={['Price list', 'Schemes', 'Your account']} cta="Order stock" btn="bg-[#1c232b] text-white" />
    <div className={`${wrap} border-t-[3px] border-[#1c232b] pb-10 pt-12`}><h1 className="max-w-5xl text-[clamp(40px,6.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]">Order by midnight. On your shelf by ten.</h1><p className="mt-6 max-w-xl text-lg text-[#46515d]">Supply for chemists and clinics. Batch, expiry and scheme on every line, so nothing on the invoice surprises you.</p></div>
    <div className={wrap}><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-[17px]"><thead className="bg-[#e8ecf0] text-[15px]"><tr>{['Item', 'Batch', 'Expiry', 'Box price', 'Scheme'].map((x) => <th key={x} className="px-4 py-3 font-semibold">{x}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-[#ccd4dc]">{r.map((x, i) => <td key={i} className={`px-4 py-3.5 ${i ? '' : 'font-semibold'}`}>{i === 3 ? `₹${x.toLocaleString('en-IN')}` : x}</td>)}</tr>)}</tbody></table></div></div>
    <div id="try" className="mt-16 bg-[#e8ecf0] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Build an order</h2><p className="mt-3 max-w-sm text-lg">Change the boxes. Buy ten of an item and one is free.</p><dl className="mt-8 max-w-sm">{[['Credit limit', '₹2,00,000'], ['Outstanding', '₹46,300'], ['Next payment', '10 Jan']].map(([a, b]) => <div key={a} className="flex justify-between border-t border-[#a9b4bf] py-3"><dt>{a}</dt><dd className="font-semibold">{b}</dd></div>)}</dl></div><div className="bg-white p-5 sm:p-7"><Wholesale /></div></div></div>
  </div>
}

function RealEstate() {
  return <div className="bg-[#f4f5f3] text-[#1b2621]">
    <Nav serif name="Neem Court" links={['Residences', 'Location', 'Documents']} cta="Arrange a visit" btn="border border-[#1b2621]" />
    <div className={`${wrap} grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
      <div><h1 className="sf text-[clamp(40px,5.2vw,68px)] leading-[1.03]">Read the plan before you read the brochure</h1><p className="mt-6 max-w-md text-lg text-[#46534c]">3 BHK, 1,480 sq ft carpet area. The measurements here are the ones in your agreement.</p><p className="mt-6 text-lg"><b>₹1.18 crore</b>, all charges listed</p></div>
      <svg viewBox="0 0 640 500" fill="none" stroke="#1b2621" strokeWidth="7" className="w-full" role="img" aria-label="Floor plan of a three bedroom flat"><path d="M20 20H620V480H20z" /><path d="M20 210H190M250 210H330V20M330 210H420M480 210H620M240 480V340M240 280V210M430 480V400M430 340V210M430 340H620" /><g strokeWidth="1.6"><path d="M190 210a60 60 0 0 1 60-60v60M420 210a60 60 0 0 1 60-60v60M240 340a60 60 0 0 1-60-60h60M430 400a60 60 0 0 0-60-60h60" /><path d="M50 50h120v90H50zM50 80h120M360 50h110v80H360zM360 76h110M270 400h120v50H270zM300 300h60v60h-60zM460 370h130v80H460zM40 380h50v80H40z" /><path d="M20 5H620M20 0v10M620 0v10" stroke="#a4552f" /></g><g fill="#1b2621" stroke="none" fontSize="16"><g fontWeight="600"><text x="50" y="170">Bedroom 1</text><text x="490" y="90">Bedroom 2</text><text x="40" y="258">Kitchen</text><text x="262" y="250">Living and dining</text><text x="452" y="250">Bedroom 3</text></g><text x="50" y="191">12 × 14 ft</text><text x="490" y="111">11 × 12 ft</text><text x="40" y="279">9 × 11 ft</text><text x="262" y="271">19 × 22 ft</text><text x="452" y="271">11 × 13 ft</text></g></svg>
    </div>
    <div id="try" className="bg-white py-16"><div className={`${wrap} grid gap-12 lg:grid-cols-2`}><div><h2 className={`sf ${h2}`}>What it costs each month</h2><p className="mt-3 max-w-sm text-lg">Set the price, down payment and loan period.</p></div><Emi /></div></div>
    <div className={`${wrap} py-16`}><h2 className={`sf ${h2}`}>Check the papers yourself</h2><ul className="mt-6 border-t border-[#1b2621]/40">{[['RERA registration', 'SAMPLE-0000'], ['Title report', 'Available to read'], ['Occupancy certificate', 'Received'], ['Sale agreement', 'Draft available']].map(([a, b]) => <li key={a} className="flex justify-between border-b border-[#1b2621]/25 py-4 text-lg"><span>{a}</span><b className="font-semibold">{b}</b></li>)}</ul></div>
  </div>
}

function Coaching() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const grid: Record<string, string[]> = { '5:00': ['Physics', 'Maths', 'Physics', 'Maths', 'Chemistry', 'Test'], '6:15': ['Maths', 'Chemistry', 'Maths', 'Physics', 'Maths', 'Test review'], '7:30': ['Doubts', '', 'Doubts', '', 'Doubts', 'Parents'] }
  const tint: Record<string, string> = { Physics: '#5d1a33', Maths: '#8c4a60', Chemistry: '#c79aa8' }
  return <div className="bg-white text-[#2b1720]">
    <Nav name="Medha Classes" links={['Batches', 'Teachers', 'Fees']} cta="Find a batch" btn="rounded bg-[#5d1a33] text-white" />
    <div className={`${wrap} grid items-end gap-8 border-t border-[#dccbd1] pb-10 pt-12 lg:grid-cols-[1.3fr_0.7fr]`}><h1 className="text-[clamp(38px,5.4vw,70px)] font-semibold leading-[1.02] tracking-[-0.035em]">Thirty students in a class, and a week you can plan around</h1><p className="text-lg text-[#5b4650]">JEE, NEET, CUET and school maths. Same teachers all year, and a report to parents every Sunday.</p></div>
    <div className={wrap}><div className="overflow-x-auto"><table className="w-full min-w-[720px] table-fixed border-collapse text-left"><thead><tr><th className="w-20 py-3 font-medium">JEE</th>{days.map((d) => <th key={d} className="px-3 py-3 font-semibold">{d}</th>)}</tr></thead><tbody>{Object.entries(grid).map(([t, r]) => <tr key={t}><th className="py-1 font-medium">{t}</th>{r.map((s, i) => <td key={i} className="p-1"><div className="flex h-[74px] items-end p-3 font-semibold" style={{ background: tint[s] || (s ? '#f1e8eb' : 'transparent'), color: tint[s] && s !== 'Chemistry' ? '#fff' : '#2b1720' }}>{s}</div></td>)}</tr>)}</tbody></table></div></div>
    <div id="try" className="mt-16 bg-[#f7f2f4] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Timings and full fees</h2><p className="mt-3 max-w-sm text-lg">Nothing is kept back for the office visit.</p></div><Batches /></div></div>
    <div className={`${wrap} py-16`}><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>The Sunday report</h2><dl className="mt-5 max-w-2xl">{[['Attendance', '5 of 5 classes'], ['Weekly test', '78 of 100, last week 71'], ['Needs practice', 'Rotational motion']].map(([a, b]) => <div key={a} className="flex justify-between gap-6 border-t border-[#dccbd1] py-4 text-lg"><dt>{a}</dt><dd className="text-right font-semibold">{b}</dd></div>)}</dl></div>
  </div>
}

function Restaurant() {
  const card = [['From the tandoor', [['Paneer tikka', 'Mint, burnt lime', '280'], ['Seekh kebab', 'Coriander, black pepper', '360'], ['Garlic naan', 'White butter', '70']]], ['From the pot', [['Dal makhani', 'Eighteen hours', '260'], ['Butter chicken', 'Tomato, fenugreek', '380'], ['Saag', 'Mustard leaf, ghee', '240']]]] as const
  return <div className="bg-[#17241f] text-[#ece6d6]">
    <Nav serif name="Tandoor Gali" links={['Menu', 'Private dining', 'Find us']} cta="Order direct" btn="border border-[#d8c08a] text-[#d8c08a]" />
    <div className={`${wrap} grid gap-12 pb-20 pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}><div><h1 className="sf text-[clamp(42px,5.6vw,76px)] leading-[1.02]">Two fires, one pot of dal, no shortcuts</h1><p className="mt-7 max-w-sm text-lg text-[#ece6d6]/85">Open noon to midnight. Tables of eight and above, please call ahead.</p></div>
      <div className="grid gap-10 border-t border-[#d8c08a]/60 pt-6 sm:grid-cols-2">{card.map(([t, l]) => <div key={t}><h2 className="sf text-2xl text-[#d8c08a]">{t}</h2><ul className="mt-5 space-y-6">{l.map(([n, d, p]) => <li key={n}><p className="sf flex justify-between text-[25px] leading-tight"><span>{n}</span><span>{p}</span></p><p className="mt-1 text-[#ece6d6]/80">{d}</p></li>)}</ul></div>)}</div></div>
    <div id="try" className="bg-[#0f1915] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}><div><h2 className={`sf ${h2}`}>Order direct</h2><p className="mt-3 max-w-xs text-lg text-[#ece6d6]/85">Same kitchen, without the delivery app’s commission.</p></div><Menu /></div></div>
  </div>
}

function Jewellery() {
  const n = 16, pt = (r: number, i: number, o = 0) => { const a = ((i + o) / n) * Math.PI * 2 - Math.PI / 2; return `${(230 + Math.cos(a) * r).toFixed(1)} ${(230 + Math.sin(a) * r).toFixed(1)}` }
  return <div className="bg-white text-[#2a2036]">
    <Nav serif name="Ratnika" links={['Bridal', 'Everyday', 'Certificates']} cta="Visit the store" btn="bg-[#3a2b4d] text-white" />
    <div className="border-t border-[#d9d3e0]"><div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-[1fr_0.9fr]`}>
      <div><h1 className="sf text-[clamp(42px,5.6vw,74px)] leading-[1.03]">Every piece comes with its papers</h1><p className="mt-6 max-w-md text-lg text-[#574b66]">Weight, purity, stone and making charge, written down before you pay and honoured when you exchange.</p>
        <dl className="mt-9 max-w-md">{[['Hallmark ID', 'SAMPLE-000000'], ['Purity', '22K916'], ['Net gold weight', '12.040 g'], ['Centre stone', '0.42 ct, VS1, F']].map(([a, b]) => <div key={a} className="flex justify-between border-t border-[#d9d3e0] py-3 text-lg"><dt>{a}</dt><dd className="font-semibold">{b}</dd></div>)}</dl></div>
      <svg viewBox="0 0 460 460" fill="none" stroke="#3a2b4d" strokeWidth="1.3" className="mx-auto w-full max-w-[460px]" role="img" aria-label="Facet drawing of a round brilliant diamond"><circle cx="230" cy="230" r="214" />{Array.from({ length: n }, (_, i) => <path key={i} d={i % 2 ? `M${pt(214, i)}L${pt(150, i, -1)}M${pt(214, i)}L${pt(150, i, 1)}` : `M${pt(214, i)}L${pt(150, i)}L${pt(98, i, 1)}M${pt(150, i)}L${pt(98, i, -1)}M${pt(214, i, 1)}L${pt(150, i)}`} />)}<path d={`M${Array.from({ length: 8 }, (_, i) => pt(98, i * 2 + 1)).join('L')}z`} fill="#f1edf5" strokeWidth="2" /><path d="M16 446H444M16 438v16M444 438v16" stroke="#9a6a1f" /></svg>
    </div></div>
    <div id="try" className="bg-[#f5f2f8] py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-2`}><div><h2 className={`sf ${h2}`}>The price, line by line</h2><p className="mt-3 max-w-sm text-lg">Gold, making charge and tax, shown separately.</p></div><GoldPrice /></div></div>
  </div>
}

function HomeServices() {
  const find = [['1', 'Ridge cap', 'Two shingles lifted', 'Repair now'], ['2', 'Chimney flashing', 'Sealant cracked', 'Repair now'], ['3', 'Gutter', 'Clear and level', 'No work needed']]
  return <div className="bg-white text-[#1f2a33]">
    <Nav name="Hometown Roof Co." links={['Repairs', 'Replacement', 'Insurance']} cta="Free inspection" btn="bg-[#a93c22] text-white" />
    <div className="bg-[#e9eef1]"><div className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
      <div><h1 className="text-[clamp(38px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.03em]">We show you the roof before we quote it</h1><p className="mt-6 max-w-md text-lg text-[#44525d]">You get a written report with every finding marked. If it only needs a repair, that is what we quote.</p></div>
      <div className="bg-white p-5 sm:p-7"><svg viewBox="0 0 620 300" fill="none" stroke="#1f2a33" strokeWidth="2" className="w-full" role="img" aria-label="Roof drawing with three marked findings"><path d="M40 200L180 60H500L590 200z" fill="#f4f6f7" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${152 - k * 28} ${88 + k * 28}H${518 + k * 18}`} strokeWidth="1" />)}<path d="M60 200v80H570v-80M130 280v-50h70v50M300 226h80v34h-80zM340 226v34M450 226h80v34h-80zM490 226v34" /><path d="M400 98V30h44v68" fill="#fff" /><path d="M36 206H594" strokeWidth="6" /><g stroke="#a93c22"><path d="M250 60V26M422 98l70-50M594 206l10 40" /></g><g stroke="none"><g fill="#a93c22"><circle cx="250" cy="18" r="15" /><circle cx="503" cy="40" r="15" /></g><circle cx="600" cy="258" r="15" fill="#44525d" /><g fill="#fff" fontSize="16" fontWeight="700" textAnchor="middle"><text x="250" y="24">1</text><text x="503" y="46">2</text><text x="600" y="264">3</text></g></g></svg><ul className="mt-4 text-[16px]">{find.map(([n, a, b, c]) => <li key={n} className="grid grid-cols-[24px_1fr_auto] gap-2 border-t border-[#ccd6dc] py-3"><b>{n}</b><span><b className="font-semibold">{a}.</b> {b}</span><b className={c === 'Repair now' ? 'text-[#a93c22]' : ''}>{c}</b></li>)}</ul></div>
    </div></div>
    <div id="try" className={`${wrap} grid gap-10 py-16 lg:grid-cols-2`}><div><h2 className={`${h2} font-semibold tracking-[-0.02em]`}>Get a rough number now</h2><p className="mt-3 max-w-sm text-lg">We confirm it in writing after the inspection.</p></div><RoofEstimate /></div>
  </div>
}

export const SITES: Record<SampleSlug, () => React.JSX.Element> = { 'playful-chemist': PlayfulChemist, 'pharma-story': PharmaStory, 'toy-town-chemist': ToyTown, 'night-chemist': NightChemist, 'heritage-chemist': HeritageChemist, 'refill-pharmacy': RefillPharmacy, 'pharma-company': PharmaCompany, 'hospital-pharmacy': HospitalPharmacy, 'ayurveda-store': AyurvedaStore, clinic: Clinic, pharmacy: Pharmacy, 'medicine-wholesale': MedicineWholesale, 'real-estate': RealEstate, coaching: Coaching, restaurant: Restaurant, jewellery: Jewellery, 'home-services': HomeServices }
