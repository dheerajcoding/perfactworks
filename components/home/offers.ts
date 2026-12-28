import { SERVICE_LIST, PROJECTS } from './content'

// Ad landing pages: /start/crm, /start/automation and so on. Match each ad to its own page.
// Timings, proof and bullet points come from content.ts, so there is only one place to edit them.
const info = (t: string) => SERVICE_LIST.find((p) => p.t === t)!
const work = (...names: string[]) => names.map((n) => PROJECTS.find((p) => p.t === n)!)

export type Offer = {
  slug: string
  need: string // preselected in the form
  title: string
  body: string
  points: string[]
  info: ReturnType<typeof info>
  proof: ReturnType<typeof work>
}

export const OFFERS: Offer[] = [
  {
    slug: 'crm', need: 'crm',
    title: 'A CRM built around how your team sells',
    body: 'Every lead assigned, called and followed up from one screen, with live dashboards for managers.',
    points: ['Your own pipeline, user roles and reports', 'Live dashboards, so managers see every call and follow-up', 'Connects to your dialer, payment gateway and ad leads'],
    info: info('CRM or internal tool'),
    proof: work('OliviaLMS', 'Lead Management System', 'Enterprise HRMS'),
  },
  {
    slug: 'automation', need: 'automation',
    title: 'Reply to every ad lead on WhatsApp, automatically',
    body: 'We connect your Meta Lead Ads and website forms to your CRM and WhatsApp, so new leads hear from you while they are still interested.',
    points: ['Meta Lead Ads synced straight into your CRM', 'WhatsApp auto-replies, follow-ups and broadcasts', 'Set up on the official WhatsApp Cloud API'],
    info: info('WhatsApp and Meta automation'),
    proof: work('Debtify', 'OliviaLMS', 'Lead Management System'),
  },
  {
    slug: 'ai-voice', need: 'ai-voice',
    title: 'An AI voice agent that calls your leads back',
    body: 'It follows your script, talks naturally and logs the outcome of every call, so your team only speaks to interested people.',
    points: ['Your script and your choice of voice', 'Transcripts and outcomes saved in your CRM', 'Already handling real outbound calls in production'],
    info: info('AI voice agent'),
    proof: work('AI Voice Agent', 'Call Transcript Analyzer', 'OliviaLMS'),
  },
  {
    slug: 'website', need: 'website',
    title: 'A fast business website that brings enquiries',
    body: 'Designed, written and built for one job: getting the right visitors to contact you.',
    points: ['Works properly on every phone', 'Contact form and WhatsApp connected from day one', 'Full source code is yours'],
    info: info('Business website'),
    proof: work('ARS Financial Enterprises', 'Pujari Baba', 'Debtify'),
  },
]
