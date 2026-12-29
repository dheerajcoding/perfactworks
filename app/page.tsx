import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LeadForm from '@/components/LeadForm'
import Price from '@/components/Price'
import { CONTACT, FAQS, PROJECTS, WEBSITE_FROM, waLink } from '@/components/home/content'
import { SAMPLES } from '@/components/samples/list'
import Hero3D from '@/components/home3d/Hero3D'
import Motion from '@/components/home3d/Motion'
import TechMap from '@/components/home3d/TechMap'
import Quotes from '@/components/home3d/Quotes'
import { Care, Cash, Hrms, Passalk, Pooja, Voice } from '@/components/home3d/Mockups'

export const metadata: Metadata = {
  title: 'PerfactWorks | Websites, Apps, AI Automation and Design',
  description: 'PerfactWorks designs, develops and automates websites, web apps, mobile apps and AI tools for businesses in India and the US. Fixed written quotes, and you own the code.',
  alternates: { canonical: '/' },
}

const SERVICES = [
  { t: 'Website Development', d: 'Fast, search-ready websites written and designed for your business.', a: 'website', h: '/services/web-development', w: 2, c: '#d3f6f6' },
  { t: 'Web Application Development', d: 'CRMs, portals and dashboards your team uses all day.', a: 'webapp', h: '/services/enterprise-systems', w: 1, c: '#dcebff' },
  { t: 'Android & Mobile App Development', d: 'One app, published to both stores.', a: 'mobile', h: '/services/app-development', w: 1, c: '#d6f8ee' },
  { t: 'UI/UX Design', d: 'Clickable screens you approve before we build.', a: 'uiux', h: '/services/ui-ux-design', w: 1, c: '#fff0dc' },
  { t: 'AI Automation & Chatbots', d: 'Replies, calls and follow-ups that run themselves.', a: 'ai', h: '/services/ai-automation', w: 1, c: '#d3f6f6' },
  { t: 'E-commerce Development', d: 'Online stores with payments, stock, delivery and invoices connected.', a: 'shop', h: '/services/ecommerce-development', w: 2, c: '#d6f8ee' },
  { t: 'SEO & Digital Growth', d: 'Get found on Google by people already searching for what you sell.', a: 'seo', h: '/services/seo-services', w: 2, c: '#dcebff' },
  { t: 'Graphic & Motion Design', d: 'Brand graphics, product videos and animation for your site and social pages.', a: 'motion', h: '/services/graphic-motion-design', w: 2, c: '#d3f6f6' },
]

const WORK = [
  { t: 'HRMS', s: 'Employee Management System', d: 'Attendance, leave and staff records in one place, synced with ESSL biometric machines. More than 300 people use it every day.', m: Hrms, bg: 'linear-gradient(135deg,#073c47,#0b7f86)', dark: true },
  { t: 'Saral Pooja', s: 'Online Pooja Booking Platform', d: 'Families choose a ceremony, a date and a pandit, then confirm from their phone.', m: Pooja, bg: 'linear-gradient(135deg,#ffe9cc,#ffd9ae)', dark: false },
  { t: 'Passalk', s: 'Social Networking Application', d: 'A React Native Android app with profiles, nearby people and live messaging.', m: Passalk, bg: 'linear-gradient(135deg,#1f3fb8,#3f8cff)', dark: true },
  { t: 'MyCashBridge', s: 'Financial Web Platform', d: 'Loan comparison and enquiries, with layered protection against bots and spam.', m: Cash, bg: 'linear-gradient(135deg,#c9f4f7,#a5e9f0)', dark: false },
  { t: 'RG Care', s: 'Foundation Website', d: 'A donation and volunteer portal that lets supporters act in a minute.', m: Care, bg: 'linear-gradient(135deg,#0f5b4b,#1f9a7c)', dark: true },
  { t: 'AI Voice Automation', s: 'Calls that answer and follow up', d: 'An AI agent phones new leads, talks naturally and saves the outcome for your team.', m: Voice, bg: 'linear-gradient(135deg,#05222b,#0a5560)', dark: true },
]

const WHY = [
  ['Creative Design Approach', 'Every site starts from your business, not a theme.', 'M4 20l4-1L19 8l-3-3L5 16l-1 4Zm10-13 3 3'],
  ['Modern Technology Stack', 'The same tools behind the products you use daily.', 'M8 7l-5 5 5 5m8-10 5 5-5 5M13.5 5l-3 14'],
  ['Scalable Solutions', 'Start small. Add users and features without a rebuild.', 'M4 20V14m5.5 6V10M15 20V7m5 13V3'],
  ['AI-Powered Development', 'AI speeds up our work and runs inside your product.', 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Zm6.5 12 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z'],
  ['Business-Focused Solutions', 'We build for enquiries, sales and hours saved.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z'],
  ['Ongoing Technical Support', 'We stay after launch for fixes, updates and hosting.', 'M4 14v-2a8 8 0 0 1 16 0v2M4 14v3a2 2 0 0 0 3 0v-3a2 2 0 0 0-3 0Zm13 0v3a2 2 0 0 0 3 0v-3a2 2 0 0 0-3 0Zm1.5 4.5c0 2-2 2.5-4.5 2.5'],
] as const

const STEPS = [
  ['Discover', 'A free 30-minute call about your business and what you need.'],
  ['Plan', 'Scope, timeline and a fixed price in writing within 48 hours.'],
  ['Design', 'Clickable screens. You approve them before we code.'],
  ['Develop', 'A working link to try every two weeks.'],
  ['Launch', 'We put it live, test it and hand you the logins.'],
  ['Grow', 'Support, new features and SEO as you need them.'],
] as const

export default function Home() {
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  const live = PROJECTS.filter((p) => p.u)
  return (
    <div className="home">
      <Header tone="glass" />
      <main>
        <section className="hero">
          <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
          <div className="shell-w relative grid items-center gap-2 pb-14 pt-[112px] lg:min-h-[min(100svh,940px)] lg:grid-cols-[1fr_1.06fr] lg:gap-0 lg:pb-10 lg:pt-24">
            <div className="hero-copy relative z-10">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white bg-white/60 py-2 pl-3 pr-4 text-[15px] font-semibold text-deep"><span className="ping" aria-hidden="true" />Available for New Projects</p>
              <h1 className="big mt-6 text-[clamp(35px,4.55vw,74px)] uppercase leading-[.98]"><span className="ln"><span>We turn</span></span> <span className="ln"><span>your ideas into</span></span> <span className="ln"><span>digital</span></span> <span className="ln"><span>experiences.</span></span></h1>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-slate-700 sm:text-xl">We design, develop, and automate digital experiences that help businesses grow, stand out, and move faster.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" data-magnet className="glow">Start Your Project</a>
                <a href="#work" data-magnet className="ghost">Explore Our Work</a>
              </div>
              <p className="mt-6 text-lg text-slate-700"><b className="big mr-2 text-[26px]">Websites from <Price {...WEBSITE_FROM} /></b><a href="#contact" className="whitespace-nowrap font-bold text-petrol underline underline-offset-4">Get my quote</a></p>
            </div>
            <Hero3D />
          </div>
        </section>

        <section className="shell-w relative z-10 -mt-2 pb-6">
          <Link href="/chemists#designs" className="glassy group grid gap-4 rounded-[28px] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
            <span><b className="big block text-[clamp(21px,2.1vw,30px)] leading-tight">Chemists and pharma companies: website, stock and billing in one system</b><span className="mt-2 block max-w-[78ch] text-slate-700">Uttar Pradesh has told retail pharmacies to run a public website since 1 November 2026. Play with eleven ready designs, three of them in full 3D: throw pills, open a giant capsule or move the cow.</span></span>
            <span className="ghost justify-self-start">See the designs</span>
          </Link>
        </section>

        <section id="services" className="scroll-mt-20 py-20 sm:py-28">
          <div className="shell-w">
            <h2 data-words className="big max-w-[17ch] text-[clamp(34px,5vw,72px)] leading-none">Everything your business needs online</h2>
            <div data-deck className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <div key={s.t} className={`tilt-box ${s.w === 2 ? 'sm:col-span-2' : ''}`}>
                  <Link href={s.h} data-tilt className={`svc group ${s.w === 2 ? 'wide2' : ''}`} style={{ ['--bg' as string]: s.c }}>
                    <Image src={`/images/art/${s.a}.webp`} alt="" width={560} height={485} className="art" />
                    <span className="txt"><h3 className="text-[22px] font-bold leading-tight text-deep">{s.t}</h3><span className="mt-2 block text-slate-700">{s.d}</span><span className="mt-4 inline-flex items-center gap-2 font-bold text-petrol">Explore service<svg viewBox="0 0 24 24" width="18" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span></span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 pb-20 sm:pb-28">
          <div className="shell-w">
            <h2 data-words className="big max-w-[16ch] text-[clamp(34px,5vw,72px)] leading-none">Work people use every day</h2>
            <div data-stack className="mt-12 space-y-5 lg:space-y-[12vh]">
              {WORK.map(({ m: M, ...w }) => (
                <article key={w.t} className="case-wrap">
                  <div className={`case ${w.dark ? 'text-white' : 'text-deep'}`} style={{ background: w.bg }}>
                    <div className="case-txt"><h3 className="big text-[clamp(34px,4.4vw,66px)] leading-none">{w.t}</h3><p className="mt-3 text-lg font-bold sm:text-xl">{w.s}</p><p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed">{w.d}</p><a href={waLink(`Hi PerfactWorks, I would like to see how you built ${w.t}.`)} target="_blank" rel="noopener" className="mt-7 inline-flex min-h-[44px] items-center font-bold underline decoration-2 underline-offset-[6px]">Ask about this project</a></div>
                    <div className="case-art" aria-hidden="true"><M /></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-slate-700">Screens above are illustrations with sample data, because client systems hold private information.</p>
            <h3 className="big mt-20 text-[clamp(26px,3vw,42px)]">Live right now. Open them and try them.</h3>
            <div data-deck className="livegrid mt-8 grid gap-5 md:grid-cols-3">
              {live.map((p) => (
                <a key={p.t} href={p.u} target="_blank" rel="noopener" className="livecard group"><span className="shot"><Image src={p.img!} alt={`${p.t} website`} width={1000} height={601} sizes="(min-width:768px) 420px, 100vw" className="w-full" /></span><span className="block p-5"><b className="text-xl text-deep">{p.t}</b><span className="mt-1 block text-slate-700">{p.d}</span><span className="mt-3 block font-bold text-petrol underline underline-offset-4">Visit {p.u!.replace('https://', '')}</span></span></a>
              ))}
            </div>
          </div>
        </section>

        <section className="night">
          <div className="aurora dark" aria-hidden="true"><i /><i /></div>
          <div className="shell-w relative py-20 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 data-words className="big text-[clamp(34px,5vw,72px)] leading-none">Why businesses choose us</h2>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
                  <div><dd className="big text-[clamp(46px,5.4vw,80px)] leading-none text-[#6ff0d8]"><span data-count="30">30</span>+</dd><dt className="mt-2 text-white/85">projects delivered</dt></div>
                  <div><dd className="big text-[clamp(46px,5.4vw,80px)] leading-none text-[#6ff0d8]"><span data-count="300">300</span>+</dd><dt className="mt-2 text-white/85">daily users on one HR system</dt></div>
                  <div><dd className="big text-[clamp(46px,5.4vw,80px)] leading-none text-[#6ff0d8]"><span data-count="48">48</span> h</dd><dt className="mt-2 text-white/85">to a fixed written quote</dt></div>
                  <div><dd className="big text-[clamp(46px,5.4vw,80px)] leading-none text-[#6ff0d8]"><span data-count="100">100</span>%</dd><dt className="mt-2 text-white/85">of the code is yours</dt></div>
                </dl>
              </div>
              <ul data-deck className="grid gap-4 sm:grid-cols-2">
                {WHY.map(([t, d, p], i) => <li key={t} className={`why ${i % 2 ? 'sm:translate-y-10' : ''}`}><span className="ico"><svg viewBox="0 0 24 24" width="28" aria-hidden="true"><path d={p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} /></svg></span><h3 className="mt-6 text-xl font-bold">{t}</h3><p className="mt-2 text-white/85">{d}</p></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-20 overflow-clip py-20 sm:py-28">
          <div className="shell-w">
            <h2 data-words className="big max-w-[16ch] text-[clamp(34px,5vw,72px)] leading-none">From first call to growing business</h2>
            <ol data-timeline className="timeline mt-14">
              {STEPS.map(([t, d], i) => <li key={t} data-step className="on"><span className="node" aria-hidden="true" /><span className="big num">0{i + 1}</span><h3 className="text-2xl font-bold text-deep">{t}</h3><p className="mt-1.5 text-slate-700">{d}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="technology" className="scroll-mt-20 pb-20 sm:pb-28">
          <div className="shell-w">
            <div className="techwrap">
              <h2 data-words className="big max-w-[18ch] text-[clamp(32px,4.4vw,62px)] leading-none">The right tool for each job</h2>
              <p className="mt-4 max-w-[52ch] text-lg text-slate-700">Pick one to see what we use it for.</p>
              <TechMap />
            </div>
          </div>
        </section>

        <section id="samples" className="scroll-mt-20 overflow-clip pb-20 sm:pb-28">
          <div className="shell-w flex flex-wrap items-end justify-between gap-6"><h2 data-words className="big max-w-[16ch] text-[clamp(34px,5vw,72px)] leading-none">Try a website like yours</h2><Link href="/samples" data-magnet className="ghost">See all samples</Link></div>
          <div className="reel" tabIndex={0} role="region" aria-label="Sample websites"><div className="reel-in">
            {SAMPLES.map((s) => <Link key={s.slug} href={`/samples/${s.slug}`} prefetch={false} className="group block w-[300px] flex-none sm:w-[430px]"><span className="block overflow-hidden rounded-[22px] border border-white shadow-[0_24px_50px_-28px_rgba(6,60,72,.5)]"><Image src={`/images/sample-${s.slug}.webp`} alt={`Sample ${s.industry} website`} width={800} height={520} className="w-full transition-transform duration-500 group-hover:scale-105" /></span><b className="mt-4 block text-lg text-deep group-hover:underline">{s.industry}</b></Link>)}
          </div></div>
          <p className="shell-w mt-4 text-slate-700">Design concepts from our studio. Open one, then ask us to make it yours.</p>
        </section>

        <section className="pb-20 sm:pb-28"><div className="shell-w"><h2 data-words className="big mb-10 text-[clamp(34px,5vw,72px)] leading-none">What clients say</h2><Quotes /></div></section>

        <section id="quote" className="scroll-mt-20 bg-white/65 py-20 sm:py-28">
          <div className="shell-w grid items-start gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div className="offer">
              <h2 className="big text-[clamp(28px,3.4vw,46px)] leading-none">Websites from</h2>
              <p className="big mt-3 text-[clamp(64px,9.5vw,138px)] leading-[.9]"><Price {...WEBSITE_FROM} /></p>
              <p className="mt-6 max-w-[42ch] text-lg text-white/90">Tell us what you need and the budget you have in mind. You get a fixed price in writing within 48 hours of the first call.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#contact" data-magnet className="ghost">Send my needs and budget</a><a href={waLink('Hi PerfactWorks, I need a quote.\nWhat I need: \nMy budget: ')} target="_blank" rel="noopener" data-magnet className="ghost light">Send on WhatsApp</a></div>
            </div>
            <div><h2 data-words className="big text-[clamp(28px,3.2vw,44px)] leading-none">Common questions</h2><div className="mt-7 divide-y divide-petrol/20">{FAQS.map((f) => <details key={f.q} className="faq py-4"><summary>{f.q}</summary><p className="mt-2 pr-6 text-slate-700">{f.a}</p></details>)}</div></div>
          </div>
        </section>

        <section id="contact" className="night scroll-mt-6">
          <div className="aurora dark" aria-hidden="true"><i /><i /></div>
          <div className="shell-w relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 data-words className="big text-[clamp(38px,5.4vw,84px)] uppercase leading-[.98]">Let’s build something amazing.</h2>
              <p className="mt-6 max-w-[40ch] text-lg text-white/85">A rough idea is enough. We reply within one working day.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"><a href={waLink('Hi PerfactWorks, I would like to discuss a project.')} target="_blank" rel="noopener" data-magnet className="glow">WhatsApp {CONTACT.phone}</a><a href={`mailto:${CONTACT.email}`} data-magnet className="ghost light">{CONTACT.email}</a></div>
              <Image src="/images/art/ai.webp" alt="" width={560} height={485} data-drift="14" className="mt-10 hidden w-[340px] lg:block" />
            </div>
            <div data-lead-form className="relative overflow-hidden rounded-[32px] bg-white p-6 text-slate-900 shadow-[0_50px_100px_-40px_rgba(0,0,0,.7)] sm:p-9"><LeadForm cta="Let’s Talk About Your Project" /></div>
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </div>
  )
}
