import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SAMPLES } from '@/components/samples/list'
import { SITES } from '@/components/samples/sites'
import { waLink } from '@/components/home/content'

type Props = { params: Promise<{ site: string }> }
export const dynamicParams = false
export const generateStaticParams = () => SAMPLES.map((s) => ({ site: s.slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site } = await params
  const s = SAMPLES.find((x) => x.slug === site)
  if (!s) return {}
  // noindex: Google must not list a made-up business as a real one
  return { title: `Sample ${s.industry.toLowerCase()} website | PerfactWorks`, description: s.does, robots: { index: false, follow: true }, alternates: { canonical: `/samples/${s.slug}` } }
}

export default async function SamplePage({ params }: Props) {
  const { site } = await params
  const s = SAMPLES.find((x) => x.slug === site)
  if (!s) notFound()
  const Site = SITES[s.slug]
  return (
    <>
      <div className="sticky top-0 z-40 bg-deep text-white">
        <div className="shell flex min-h-[52px] items-center justify-between gap-4 py-2 text-[15px]">
          <p>Sample by PerfactWorks. {s.name} is not a real business.</p>
          <Link href="/samples" className="flex-none font-semibold underline underline-offset-4">All samples</Link>
        </div>
      </div>
      <main><Site /></main>
      <section className="bg-deep py-16 text-white">
        <div className="shell">
          <h2 className="wide max-w-2xl text-[clamp(28px,4vw,46px)] font-extrabold leading-[1.06]">Want one like this for your business?</h2>
          <p className="mt-4 max-w-xl text-lg text-white/90">We design it around your brand, photos and prices. We can also connect the work behind it: {s.extra.charAt(0).toLowerCase() + s.extra.slice(1)}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?service=website" className="btn btn-white">Book a free call</Link>
            <a href={waLink(`Hi PerfactWorks, I saw your sample website for ${s.industry.toLowerCase()} and want something like it.`)} target="_blank" rel="noopener" className="btn btn-line">Ask on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  )
}
