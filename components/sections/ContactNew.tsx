import LeadForm from '@/components/LeadForm'
import { CONTACT, PROCESS, waLink } from '@/components/home/content'

export default function ContactNew() {
  return (
    <section className="bg-gradient-to-b from-primary-50/60 to-white pb-20 pt-28 sm:pt-32">
      <div className="container-custom">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">Book a free 30-minute call</h1>
            <p className="mt-3 max-w-xl text-lg text-slate-600">Tell us what you need. A rough idea is enough, and you get a fixed written quote within 48 hours of the call.</p>
            <div data-lead-form className="relative mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-teal-md sm:p-8">
              <LeadForm />
            </div>
          </div>
          <aside className="space-y-8 lg:pt-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Rather talk now?</h2>
              <a href={waLink('Hi PerfactWorks, I would like to discuss a project.')} target="_blank" rel="noopener" className="mt-4 flex h-12 items-center justify-center rounded-xl border-2 border-primary-700 px-6 font-semibold text-primary-800 transition-colors hover:bg-primary-50">Chat on WhatsApp</a>
              <dl className="mt-5 space-y-3 text-slate-700">
                <div><dt className="text-sm text-slate-500">Phone</dt><dd className="font-semibold"><a className="hover:text-primary-700" href={`tel:+${CONTACT.whatsapp}`}>{CONTACT.phone}</a><br /><a className="hover:text-primary-700" href="tel:+919999631770">+91 99996 31770</a></dd></div>
                <div><dt className="text-sm text-slate-500">Email</dt><dd className="font-semibold"><a className="hover:text-primary-700" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
                <div><dt className="text-sm text-slate-500">Hours (IST)</dt><dd className="font-semibold">Mon to Fri 9 AM – 6 PM, Sat 10 AM – 4 PM</dd></div>
              </dl>
            </div>
            <div className="border-t border-slate-200 pt-8">
              <h2 className="text-xl font-bold text-slate-900">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {PROCESS.map((p, i) => (
                  <li key={p.t} className="flex gap-4">
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-primary-100 text-sm font-bold text-primary-800">{i + 1}</span>
                    <div><p className="font-semibold text-slate-900">{p.t}</p><p className="text-slate-600">{p.d}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
