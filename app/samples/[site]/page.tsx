import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PHARMA_SLUGS, SAMPLES } from '@/components/samples/list'
import { SITES } from '@/components/samples/sites'
import { Logo } from '@/components/Header'
import SectionLinks from '@/components/samples/SectionLinks'
import { waLink } from '@/components/home/content'

type Props = { params: Promise<{ site: string }> }
export const dynamicParams = false
export const generateStaticParams = () => SAMPLES.map((s) => ({ site: s.slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site } = await params
  const s = SAMPLES.find((x) => x.slug === site)
  if (!s) return {}
  // noindex: Google must not list a made-up business as a real one
  return { title: `${s.name}: design concept | PerfactWorks`, description: s.does, robots: { index: false, follow: true }, alternates: { canonical: `/samples/${s.slug}` } }
}

export default async function SamplePage({ params }: Props) {
  const { site } = await params
  const s = SAMPLES.find((x) => x.slug === site)
  if (!s) notFound()
  const Site = SITES[s.slug]
  const pharma = PHARMA_SLUGS.includes(s.slug)
  const ask = waLink(`Hi PerfactWorks, I like your “${s.name}” design (${s.industry}). I want one like it for my business.`)
  return (
    <>
      <div className="sticky top-0 z-40 bg-deep text-white">
        <div className="shell flex min-h-[52px] items-center justify-between gap-2.5 py-2 text-[14px] sm:gap-4 sm:text-[15px]">
          <Link href="/" aria-label="PerfactWorks home" className="flex-none rounded-lg bg-white px-2 py-1.5"><Logo className="h-[20px] sm:h-[26px]" /></Link>
          <p className="mr-auto hidden min-w-0 leading-snug lg:block">Design concept by PerfactWorks</p>
          <span className="flex flex-none items-center gap-3 sm:gap-6"><Link href={pharma ? '/chemists#designs' : '/samples'} className="font-semibold underline underline-offset-4"><span className="lg:hidden">Design concepts</span><span className="hidden lg:inline">All designs</span></Link><Link href="/" className="hidden font-semibold underline underline-offset-4 sm:block">Home</Link><a href={ask} target="_blank" rel="noopener" className="whitespace-nowrap rounded-full bg-white px-3 py-2 font-bold sm:px-4 text-deep">I want this</a></span>
        </div>
      </div>
      <main data-sample><Site /></main>
      <SectionLinks />
      <section className="bg-deep py-16 text-white">
        <div className="shell">
          <h2 className="wide max-w-2xl text-[clamp(28px,4vw,46px)] leading-[1.06]">Want one like this for your business?</h2>
          <p className="mt-4 max-w-xl text-lg text-white/90">We design it around your brand, photos and prices. We can also connect the work behind it: {s.extra.charAt(0).toLowerCase() + s.extra.slice(1)}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact?service=${s.need}`} className="btn btn-white">Get a quote</Link>
            <a href={ask} target="_blank" rel="noopener" className="btn btn-line">I want this design</a>
          </div>
          <p className="mt-7"><Link href={pharma ? '/chemists#designs' : '/samples'} className="font-semibold underline underline-offset-4">See {pharma ? 'all chemist and pharma designs' : 'all samples'}</Link><Link href="/" className="ml-7 font-semibold underline underline-offset-4">PerfactWorks home</Link></p>
          <p className="mt-6 text-white/80">{s.name} is a design concept, shown with sample names and details. Yours would carry your own.</p>
        </div>
      </section>
    </>
  )
}
