import { Licence, Nav, balooClass, wrap } from './pharma'
import { CapsuleStory, PillPlay, Town } from './play-widgets'
import './play.css'

export function PlayfulChemist() {
  return <div className="play">
    <Nav name="Dr. Goli" cls="disp text-[28px]" links={['Play', 'What we do', 'Licence']} cta="Order now" btn="rounded-full bg-[#1c1033] text-white" />
    <PillPlay />
    <div id="try" className="scroll-mt-[52px] bg-[#1c1033] py-20 text-white"><div className={`${wrap} grid gap-10 md:grid-cols-3`}>{[['Send a photo', 'Your prescription, a strip or just the empty box. We can read doctors’ handwriting.'], ['We check it', 'A registered pharmacist looks at every order. This part is not silly at all.'], ['Ding dong', 'Medicines at your door in about 40 minutes, with a bill and batch numbers.']].map(([a, b], i) => <div key={a}><b className="disp text-6xl" style={{ color: ['#ff8a94', '#ffd23f', '#6be3bd'][i] }}>{i + 1}</b><h2 className="disp mt-3 text-3xl">{a}</h2><p className="mt-3 text-lg text-white/90">{b}</p></div>)}</div><p className={`${wrap} mt-12 text-lg text-white/90`}>The pills on this page are toys. The real ones are not: keep medicines away from children.</p></div>
    <div className={`${wrap} py-20`}><Licence title="Serious where it counts" h="disp text-[clamp(32px,4.2vw,60px)] leading-none" line="border-[#1c1033]/30" photo="#fff" /></div>
  </div>
}
export function PharmaStory() {
  return <div className="kanika">
    <Nav name="Kanika Pharma" cls="disp text-2xl" links={['Our story', 'Products', 'Partners']} cta="Talk to us" btn="rounded-full bg-white text-[#1a1fd6]" />
    <CapsuleStory />
    <div className="bg-white py-20 text-[#10135c]"><div className={wrap}><h2 className="disp max-w-[14ch] text-[clamp(36px,5.4vw,80px)] leading-[.95]">What we make</h2><ul className="mt-10 grid gap-x-12 md:grid-cols-2">{[['Heart and blood pressure', '18 products'], ['Diabetes', '14 products'], ['Pain and fever', '11 products'], ['Vitamins', '9 products']].map(([a, b]) => <li key={a} className="flex items-baseline justify-between gap-5 border-t-2 border-[#10135c] py-6"><b className="disp text-[clamp(22px,2.4vw,32px)]">{a}</b><span className="flex-none text-lg">{b}</span></li>)}</ul></div></div>
    <div id="try" className={`${wrap} grid scroll-mt-[52px] gap-10 py-20 md:grid-cols-3`}>{[['Distributors', 'Ask for your district and see scheme rates.'], ['Doctors', 'Request samples and product papers.'], ['Careers', 'See open jobs in the plant, lab and field.']].map(([a, b]) => <div key={a} className="border-t-2 border-white pt-5"><h2 className="disp text-3xl">{a}</h2><p className="mt-2 text-lg">{b}</p></div>)}</div>
  </div>
}
export function ToyTown() {
  return <div className={`toy ${balooClass}`}>
    <Town />
    <div className="bg-[#0d5c46] py-20 text-white"><div className={`${wrap} grid gap-10 md:grid-cols-3`}>{[['Call or WhatsApp', 'Speak to the same person who has served you for years.'], ['Home delivery', 'Free within 3 km. Raju knows every lane.'], ['Monthly khata', 'One bill at the end of the month for regular families.']].map(([a, b]) => <div key={a}><h2 className="bl text-4xl">{a}</h2><p className="mt-2 text-lg text-white/90">{b}</p></div>)}</div></div>
    <div className="bg-[#fff6e0] py-20"><div className={wrap}><Licence title="A proper shop with a proper licence" h="bl text-[clamp(34px,4.4vw,60px)] leading-none" line="border-[#12343c]/25" photo="#ffe0a3" /></div></div>
  </div>
}
