import Link from 'next/link'
import localFont from 'next/font/local'
import { QR } from '../pharmacy/qr'
import { BatchCheck, Blister, Cabinet, FlapBoard, Herbarium, LedCross, Molecule, NightClock, NightOrder } from './pharma-widgets'
import './pharma.css'

// Six chemist and pharma designs. Each one is built around an object from the trade itself.
const rozha = localFont({ src: '../../app/fonts/samples/rozha.woff2', variable: '--f-rozha', preload: false, display: 'swap' })
const baloo = localFont({ src: '../../app/fonts/samples/baloo.woff2', weight: '400 800', variable: '--f-baloo', preload: false, display: 'swap' })
const b612 = localFont({ src: '../../app/fonts/samples/b612.woff2', weight: '700', variable: '--f-b612', preload: false, display: 'swap' })
const fell = localFont({ src: '../../app/fonts/samples/fell.woff2', variable: '--f-fell', preload: false, display: 'swap' })

export const wrap = 'mx-auto w-full max-w-[1240px] px-5 md:px-10'
export const balooClass = baloo.variable
export function Nav({ name, links, cta, btn, cls = '' }: { name: string; links: string[]; cta: string; btn: string; cls?: string }) {
  return <div className={`${wrap} flex min-h-[84px] items-center gap-8`}><Link href="/" title="PerfactWorks home" className={`mr-auto leading-tight ${cls}`}>{name}</Link>{links.map((l, i) => <a key={l} href="#try" data-sec={i + 1} className="hidden underline-offset-8 hover:underline md:block">{l}</a>)}<a href="#try" className={`inline-flex min-h-[48px] flex-none items-center whitespace-nowrap px-5 font-semibold ${btn}`}>{cta}</a></div>
}
const LIC: [string, string][] = [['Drug licence', 'SAMPLE-20B-0000'], ['Valid until', '31 Mar 2030'], ['Pharmacist', 'N. Siddiqui'], ['Registration', 'SAMPLE-00000'], ['Address', 'Shop 4, Sample Market']]
/** Licence, pharmacist with photo, address and QR code: the details Uttar Pradesh asks chemists to publish. */
export function Licence({ title, h, line, photo, note = 'Our pharmacist checks every prescription before it leaves the counter.', person = 'pharmacist', rows = LIC }: { title: string; h: string; line: string; photo: string; note?: string; person?: string; rows?: [string, string][] }) {
  return <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-14">
    <div><h2 className={h}>{title}</h2><p className="mt-3 max-w-[32ch] text-lg">{note}</p></div>
    <div className="grid gap-6 sm:grid-cols-[150px_1fr]"><div className="flex gap-4 sm:block"><svg viewBox="0 0 150 170" className="w-[130px] sm:w-full" role="img" aria-label={`Space for your ${person}’s photo`} style={{ background: photo }}><g fill="currentColor" opacity=".55"><circle cx="75" cy="66" r="29" /><path d="M20 170c0-44 22-64 55-64s55 20 55 64Z" /></g><path d="m58 108 17 24 17-24" fill="none" stroke={photo} strokeWidth="6" /></svg><p className="mt-2 text-sm">Your {person}’s photo goes here</p></div>
      <div><dl className="text-[17px]">{rows.map(([a, b]) => <div key={a} className={`flex justify-between gap-5 border-t py-2.5 ${line}`}><dt>{a}</dt><dd className="text-right font-bold">{b}</dd></div>)}</dl><div className={`flex items-center gap-4 border-t pt-4 ${line}`}><svg viewBox={`-2 -2 ${QR.size + 4} ${QR.size + 4}`} className="h-20 w-20 flex-none bg-white" role="img" aria-label="QR code"><path d={QR.d} fill="#101418" /></svg><p>Scan at our counter to open this website.</p></div></div></div>
  </div>
}

export function NightChemist() {
  return <div className="night-c">
    <Nav name="Raat Din Medicos" cls="text-2xl font-bold" links={['Medicines', 'Delivery', 'Our licence']} cta="Call now" btn="rounded-full bg-[#ffb648] text-[#1c1204]" />
    <div className={`${wrap} grid items-center gap-6 pb-16 pt-4 lg:grid-cols-[1fr_1fr]`}>
      <div><h1 className="disp text-[clamp(44px,6.6vw,98px)] leading-[.95]"><NightClock /></h1><p className="mt-7 max-w-[36ch] text-xl text-white/85">Medicines at any hour, checked by a pharmacist and brought to your door by our own riders.</p><p className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-lg"><span><b className="block text-3xl text-[#ffb648]">24 hours</b>every day of the year</span><span><b className="block text-3xl text-[#ffb648]">25 minutes</b>within 2 km at night</span></p></div>
      <LedCross />
    </div>
    <div id="try" className="bg-[#0d1636] py-20"><div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-20`}><div><h2 className="disp text-[clamp(32px,4.2vw,60px)] leading-none">Need it before morning?</h2><p className="mt-5 max-w-[38ch] text-lg text-white/85">Send a photo of the prescription. You can follow each step until our rider rings the bell.</p></div><NightOrder /></div></div>
    <div className={`${wrap} py-20`}><Licence title="Licensed, day and night" h="disp text-[clamp(28px,3.4vw,46px)] leading-tight" line="border-white/25" photo="#1b2850" /></div>
  </div>
}

export function HeritageChemist() {
  return <div className={`herit ${rozha.variable}`}>
    <Nav name="Haridas & Grandsons" cls="rz text-[26px]" links={['The shop', 'Medicines', 'Licence']} cta="Order by phone" btn="rounded-md bg-[#0f4a38] text-white" />
    <div className={`${wrap} grid items-start gap-12 pb-20 pt-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16`}>
      <div className="lg:pt-10"><h1 className="rz text-[clamp(50px,7vw,104px)] leading-[.94]">Ask us. We know which drawer.</h1><p className="mt-7 max-w-[36ch] text-xl">Three generations behind the same counter. Now you can look inside the cabinet from home, before you walk over.</p></div>
      <div id="try"><Cabinet /></div>
    </div>
    <div className="bg-[#0f4a38] py-20 text-[#fdf6e6]"><div className={`${wrap} grid gap-10 md:grid-cols-3`}>{[['Your family’s record', 'We keep the names and strengths your family uses, so a refill takes one call.'], ['Honest substitutes', 'If a brand is out of stock, the pharmacist tells you the options and the price of each.'], ['Home delivery', 'Free within the neighbourhood, by the same two people every time.']].map(([a, b]) => <div key={a}><h2 className="rz text-3xl">{a}</h2><p className="mt-3 text-lg text-white/90">{b}</p></div>)}</div></div>
    <div className={`${wrap} py-20`}><Licence title="On the wall, and online" h="rz text-[clamp(32px,4vw,54px)] leading-tight" line="border-[#2c180a]/30" photo="#e6cfa4" /></div>
  </div>
}

export function RefillPharmacy() {
  return <div className={`refill ${baloo.variable}`}>
    <Nav name="Har Mahine" cls="text-3xl font-extrabold" links={['How it works', 'Your plan', 'Licence']} cta="Start my refill" btn="rounded-full bg-[#1f0610] text-white" />
    <div className={`${wrap} pb-20 pt-4`}>
      <h1 className="max-w-[13ch] text-[clamp(56px,10.5vw,158px)] font-extrabold leading-[.86] tracking-[-.045em]">Never run out again.</h1>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[.62fr_1.38fr]"><p className="max-w-[30ch] text-xl font-medium">Your monthly medicines, sorted by day and time. Pop one and see when the next strip arrives.</p><div id="try"><Blister /></div></div>
    </div>
    <div className="bg-[#1f0610] py-20 text-white"><ol className={`${wrap} grid gap-10 md:grid-cols-3`}>{[['Send your prescription once', 'Our pharmacist reads it and calls you if anything is unclear.'], ['We sort it by day', 'Morning and night doses in one strip, labelled with your name.'], ['The next one arrives early', 'Five days before you finish. Pause or change it on WhatsApp.']].map(([a, b], i) => <li key={a}><b className="text-6xl font-extrabold text-[#ff9ab4]">{i + 1}</b><h2 className="mt-2 text-3xl font-bold leading-tight">{a}</h2><p className="mt-2 text-lg text-white/90">{b}</p></li>)}</ol></div>
    <div className={`${wrap} py-20`}><Licence title="Real pharmacists, real licence" h="text-[clamp(34px,4.4vw,60px)] font-extrabold leading-none tracking-[-.03em]" line="border-[#1f0610]/30" photo="#fff" /></div>
  </div>
}

export function PharmaCompany() {
  const P = [['Pain and fever', 'Paracetamol, Ibuprofen', 'Tablets, syrup', '14'], ['Diabetes', 'Metformin, Glimepiride', 'Tablets', '11'], ['Heart', 'Amlodipine, Telmisartan', 'Tablets', '9'], ['Stomach', 'Pantoprazole, Domperidone', 'Tablets, injections', '12'], ['Infection', 'Cefixime, Azithromycin', 'Tablets, dry syrup', '16']]
  return <div className="lab">
    <Nav name="Ondrila Labs" cls="disp text-2xl" links={['Products', 'Quality', 'Partners']} cta="Become a distributor" btn="bg-[#11161b] text-white" />
    <div className={`${wrap} grid items-center gap-8 pb-16 lg:grid-cols-[1.05fr_.95fr]`}><div><h1 className="disp text-[clamp(44px,6.4vw,96px)] leading-[.94]">Get every molecule right, every time.</h1><p className="mt-7 max-w-[42ch] text-xl">We make tablets, syrups and injections for distributors, hospitals and other brands across India.</p></div><Molecule /></div>
    <div className="bg-white py-20"><div className={wrap}><h2 className="disp text-[clamp(32px,4.4vw,64px)] leading-none">62 products, five areas</h2><ul className="mt-10 border-t-[3px] border-[#11161b]">{P.map(([a, b, c, n]) => <li key={a} className="area grid items-baseline gap-x-8 gap-y-1 border-b border-[#11161b]/25 py-6 md:grid-cols-[1.1fr_1.3fr_1fr_60px]"><b className="disp text-[clamp(24px,2.6vw,36px)]">{a}</b><span className="text-lg">{b}</span><span className="text-lg">{c}</span><b className="disp text-2xl md:text-right">{n}</b></li>)}</ul></div></div>
    <div id="try" className="bg-[#ff7a45] py-20"><div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-20`}><div><h2 className="disp text-[clamp(34px,4.6vw,68px)] leading-[.98]">Is your pack genuine? Check it.</h2><p className="mt-5 max-w-[38ch] text-xl">Type the batch number. You see when it was made, when it expires and whether our lab released it.</p></div><BatchCheck /></div></div>
    <div className={`${wrap} grid gap-10 py-20 md:grid-cols-3`}>{[['For distributors', 'Ask for your territory, see scheme rates and download the product list.'], ['For brands', 'Third-party manufacturing, from trial batch to printed carton.'], ['For hospitals', 'Tender papers, test reports and rate contracts in one login.']].map(([a, b]) => <div key={a} className="border-t-[3px] border-[#11161b] pt-5"><h2 className="disp text-3xl">{a}</h2><p className="mt-3 text-lg">{b}</p></div>)}</div>
  </div>
}

export function HospitalPharmacy() {
  return <div className={`term ${b612.variable}`}>
    <Nav name="Kalindi Hospital Pharmacy" cls="text-xl font-bold" links={['Prices', 'Find us', 'Licence']} cta="Ask the counter" btn="rounded-lg bg-[#15171a] text-[#ffd21f]" />
    <div className={`${wrap} pb-20 pt-4`}><div className="grid items-end gap-6 lg:grid-cols-[1.3fr_.7fr]"><h1 className="text-[clamp(46px,7.4vw,112px)] font-bold leading-[.92] tracking-[-.05em]">Every price, on the board.</h1><p className="max-w-[36ch] text-xl font-medium">See what we pay and what you pay, before you reach the counter. Updated every Monday.</p></div>
      <div id="try" className="mt-10"><FlapBoard /></div><p className="mt-4 font-medium">Sample prices in rupees, per strip or piece.</p></div>
    <div className="bg-[#15171a] py-20 text-white"><div className={`${wrap} grid gap-10 md:grid-cols-3`}>{[['1', 'Ground floor, Gate 2', 'Follow the yellow line from reception.'], ['2', 'Open all day and night', 'One pharmacist is always on duty.'], ['3', 'Bring your ward slip', 'Admitted patients can add it to the final bill.']].map(([n, a, b]) => <div key={n} className="flex gap-5"><span className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-[#ffd21f] text-3xl font-bold text-[#15171a]">{n}</span><div><h2 className="text-2xl font-bold">{a}</h2><p className="mt-1 text-lg text-white/85">{b}</p></div></div>)}</div></div>
    <div className={`${wrap} py-20`}><Licence title="Checked and licensed" h="text-[clamp(32px,4.2vw,60px)] font-bold leading-none tracking-[-.04em]" line="border-[#15171a]/30" photo="#f3bf00" /></div>
  </div>
}

export function AyurvedaStore() {
  return <div className={`herb ${fell.variable}`}>
    <Nav name="Van Patra" cls="fl text-[32px]" links={['Plants', 'Shop', 'Our farms']} cta="Visit the shop" btn="rounded-sm bg-[#26315f] text-white" />
    <div className={`${wrap} grid items-center gap-12 pb-20 pt-4 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}><div><h1 className="fl text-[clamp(50px,6.8vw,104px)] leading-[.96] tracking-[-.02em]">Know the plant before you buy the jar</h1><p className="mt-7 max-w-[38ch] text-xl">Every powder, oil and tea on our shelf starts as a plant we can name, from a farm we can show you.</p></div><div id="try"><Herbarium /></div></div>
    <div className="bg-[#26315f] py-20 text-white"><div className={wrap}><h2 className="fl text-[clamp(36px,4.6vw,66px)] leading-none">From the shelf</h2><ul className="mt-10 grid gap-x-12 md:grid-cols-2">{[['Tulsi tea', '50 g tin', '₹180'], ['Neem soap', 'Bar of 100 g', '₹95'], ['Brahmi hair oil', '200 ml bottle', '₹320'], ['Aloe gel', '150 ml jar', '₹210']].map(([a, b, c]) => <li key={a} className="flex items-baseline gap-4 border-t border-white/35 py-5"><b className="fl text-3xl font-normal">{a}</b><span className="text-lg text-white/85">{b}</span><b className="ml-auto text-xl">{c}</b></li>)}</ul><p className="mt-6 text-white/85">Sample products and prices. Ask a doctor before you use any herb as medicine.</p></div></div>
    <div className={`${wrap} py-20`}><Licence title="Who we are" h="fl text-[clamp(36px,4.6vw,64px)] leading-none" line="border-[#26315f]/35" photo="#c3cfb2" person="owner" note="Come in and ask about any plant on the shelf. We will show you where it was grown." rows={[['Shop licence', 'SAMPLE-0000'], ['Owner', 'R. Joshi'], ['Farm', 'Sample Farm, Dehradun'], ['Address', 'Shop 7, Sample Market']]} /></div>
  </div>
}
