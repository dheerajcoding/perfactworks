// Homepage copy, in one place. Edit text, projects, prices and contact details here.
// Rule for this page: no invented testimonials, logos or statistics. Only numbers you can prove.

export const CONTACT = {
  email: 'worksperfact@gmail.com', // switch to hello@perfactworks.com once business email is set up
  phone: '+91 92114 65772',
  whatsapp: '919211465772',
  city: 'New Delhi, India',
}

// Homepage 3D background: 'code' (editor windows, git graph, code rain) or 'city' (circuit city of server towers)
export const BACKGROUND_THEME: 'code' | 'city' = 'code'

export const waLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const CHAPTERS = [
  { id: 'signal', name: 'Signal', mood: 'Night' },
  { id: 'capture', name: 'Capture', mood: 'Dawn' },
  { id: 'route', name: 'Route', mood: 'Morning' },
  { id: 'converse', name: 'Converse', mood: 'Midday' },
  { id: 'scale', name: 'Scale', mood: 'Golden hour' },
  { id: 'launch', name: 'Launch', mood: 'Night' },
] as const

export const STACK = ['MERN', 'Next.js', 'TypeScript', 'AWS', 'Redis', 'Socket.IO', 'WhatsApp Cloud API', 'Meta Marketing API', 'Razorpay', 'Zoom API', 'Vicidial', 'LLM + Voice', 'GitHub Actions', 'NGINX + PM2']

export const PROOF_NUMBERS = [
  { v: '30+', l: 'projects shipped' },
  { v: '300+', l: 'daily users on one HR system' },
  { v: '99%+', l: 'uptime on production apps' },
  { v: 'India · US', l: 'clients served' },
]

type Proof = { name: string; note: string; status: string; url?: string }
type Scene = { kicker: string; title: string; body: string; points: string[]; proof?: Proof[]; link?: { href: string; label: string } }

export const SCENES: Record<'capture' | 'route' | 'converse' | 'scale', Scene> = {
  capture: {
    kicker: 'Capture',
    title: 'Catch every lead the moment it fires.',
    body: 'Ads, forms and landing pages push leads straight into your system, already checked and tagged. Nothing waits in a spreadsheet.',
    points: [
      'Meta Lead Ads and the Conversions API wired directly into your CRM',
      'Fast landing pages and multi-step application forms',
      'Spam and bot defences: rate limiting, CSRF tokens, honeypots',
    ],
    proof: [
      { name: 'MyCashBridge', note: 'Loan comparison and lead-capture portal', status: 'Being upgraded' },
      { name: 'Debtify', note: 'Debt-settlement lead funnel for a US client', status: 'Live', url: 'https://godebtify.com' },
    ],
    link: { href: '/services/web-development', label: 'Web development' },
  },
  route: {
    kicker: 'Route',
    title: 'One CRM that knows where every lead is.',
    body: 'Leads get assigned, called and followed up from one screen. Managers watch it happen live, and nothing slips between teams.',
    points: [
      'Multi-tenant CRMs with role-based access (7 roles on OliviaLMS)',
      'Real-time dashboards on Socket.IO and Redis pub/sub',
      'Dialer, biometric device and payment gateway integrations',
    ],
    proof: [
      { name: 'OliviaLMS', note: 'Multi-tenant CRM with built-in telephony', status: 'Live' },
      { name: 'Enterprise HRMS', note: '300+ daily users at 99%+ uptime', status: 'Live' },
    ],
    link: { href: '/services/enterprise-systems', label: 'Enterprise systems' },
  },
  converse: {
    kicker: 'Converse',
    title: 'Answer in seconds, not hours.',
    body: 'Automations reply on WhatsApp the moment a lead arrives, and an AI voice agent calls them back while they are still interested.',
    points: [
      'WhatsApp Cloud API flows, auto-replies and broadcasts',
      'AI voice agent for outbound follow-up: speech-to-text → LLM → text-to-speech',
      'Call-transcript analysis that flags conversations for review',
    ],
    proof: [
      { name: 'AI Voice Agent', note: 'Handling real outbound calls in production', status: 'Live' },
      { name: 'Call Transcript Analyzer', note: 'Multilingual translation and AI call scoring', status: 'Live' },
    ],
    link: { href: '/services/saas-mvp-development', label: 'SaaS & AI products' },
  },
  scale: {
    kicker: 'Scale',
    title: 'Built to stay up while you grow.',
    body: 'We deploy and look after what we build. One partner from the first line of code to the 3 a.m. alert.',
    points: [
      'AWS or VPS hosting with NGINX and PM2',
      'CI/CD on GitHub Actions with automated tests',
      'Backups, uptime monitoring and a support window after launch',
    ],
  },
}

export type Project = { t: string; c: 'India' | 'US' | 'AI' | 'Systems'; st: string; d: string; u?: string; img?: string }

// Real work only. Check that a site loads before giving it a `u` link: a dead link costs trust.
export const PROJECTS: Project[] = [
  { t: 'Debtify', c: 'US', st: 'Live', d: 'Debt-settlement lead platform for a US client: English and Spanish site, short application form and a staff console.', u: 'https://godebtify.com', img: '/images/work-debtify.webp' },
  { t: 'ARS Financial Enterprises', c: 'India', st: 'Live', d: 'Website for a GST, income tax and company registration practice, with every service searchable and WhatsApp enquiries.', u: 'https://arsfinancialenterprises.com', img: '/images/work-ars-financial.webp' },
  { t: 'Pujari Baba', c: 'India', st: 'Live', d: 'Pandit and pooja booking site: priced packages, samagri lists and one-tap booking on WhatsApp.', u: 'https://pujaribaba.com', img: '/images/work-pujari-baba.webp' },
  { t: 'Lead Management System', c: 'Systems', st: 'In use', d: 'Dashboard where managers assign leads to agents and watch qualification live.', img: '/images/work-lead-dashboard.webp' },
  { t: 'Call Transcript Analyzer', c: 'AI', st: 'In use', d: 'Translates and scores call transcripts for quality teams, with TXT and DOCX export.', img: '/images/work-transcript-analyzer.webp' },
  { t: 'Enterprise HRMS', c: 'Systems', st: 'In use', d: 'Attendance and employee records synced with ESSL biometric machines. 300+ people use it daily.' },
  { t: 'OliviaLMS', c: 'Systems', st: 'In use', d: 'Lead CRM for sales and call-centre teams, with calling built in.' },
  { t: 'AI Voice Agent', c: 'AI', st: 'In use', d: 'Calls and follows up leads in natural conversation, then saves the outcome.' },
  { t: 'Ritual Mitra', c: 'India', st: 'Built', d: 'Booking for home and temple poojas, astrology calls and a pooja shop, with Razorpay payments.' },
  { t: 'RGcare Foundation', c: 'India', st: 'Built', d: 'Donation and volunteer portal for a non-profit.' },
  { t: 'MyCashBridge', c: 'India', st: 'Being upgraded', d: 'Loan comparison and lead-capture portal.' },
  { t: 'Afterbell', c: 'US', st: 'In build', d: 'After-school activity finder with payments and live Zoom classes.' },
]

export const PROCESS = [
  { t: 'Discovery call', d: 'A free 30-minute call. Written scope, timeline and fixed quote within 48 hours.' },
  { t: 'Design and plan', d: 'Clickable screens and a data model you sign off before the build starts.' },
  { t: 'Build in sprints', d: 'A working staging link every two weeks, with updates on WhatsApp.' },
  { t: 'Launch and care', d: 'Deployment, monitoring and a support window. Full source code is yours.' },
]

// Starting prices. `usd` is what US and other overseas visitors see. Both are yours to change.
// Keep them in line with ESTIMATOR below. (USD set in Dec 2026 at about ₹92 to $1, rounded up.)
export const PRICING = [
  { t: 'Business website', inr: 15000, usd: 175, per: '', d: 'Designed and written for your business, with enquiries going to your WhatsApp and email.', time: '1–2 weeks', href: '/services/web-development', start: '/start/website' },
  { t: 'WhatsApp and Meta automation', inr: 15000, usd: 175, per: '', d: 'Ad and website leads land in your CRM and get a WhatsApp reply straight away.', time: '1–2 weeks', href: '/start/automation', start: '/start/automation' },
  { t: 'CRM or internal tool', inr: 60000, usd: 675, per: '', d: 'Built around how your team works: leads, staff, stock, billing, attendance.', time: '3–6 weeks', href: '/services/enterprise-systems', start: '/start/crm' },
  { t: 'AI voice agent', inr: 50000, usd: 550, per: 'plus call charges', d: 'Calls new leads with your script and logs every outcome.', time: '2–4 weeks', href: '/start/ai-voice', start: '/start/ai-voice' },
  { t: 'Web app or customer portal', inr: 80000, usd: 875, per: '', d: 'Logins, payments, dashboards and anything your customers need to do online.', time: '4–8 weeks', href: '/services/web-development', start: '/contact?service=web-app' },
  { t: 'Mobile app', inr: 120000, usd: 1325, per: '', d: 'One build for iPhone and Android, published to both stores.', time: '6–10 weeks', href: '/services/app-development', start: '/contact?service=mobile-app' },
  { t: 'Care plan', inr: 15000, usd: 175, per: 'a month', d: 'Hosting, backups, fixes and small new features after launch.', time: 'Ongoing', href: '/contact', start: '/contact' },
]
export const USD_RATE = 92 // used by the estimator only

export const FOUNDER = {
  name: 'Dheeraj Kumar',
  role: 'Founder and full-stack engineer',
  github: 'https://github.com/dheerajcoding',
  photo: '', // add a real photo to /public/images and put its path here: it is the strongest trust signal you can add
}

// Project estimator. Ranges in INR (thousands) and weeks. Ballpark only.
export const ESTIMATOR = {
  types: [
    { id: 'automation', label: 'Meta / WhatsApp automation', lo: 15, hi: 50, w: [1, 2] },
    { id: 'landing', label: 'Landing page or business website', lo: 15, hi: 40, w: [1, 2] },
    { id: 'crm', label: 'CRM or internal tool', lo: 60, hi: 200, w: [3, 6] },
    { id: 'webapp', label: 'Web app or customer portal', lo: 80, hi: 250, w: [4, 8] },
    { id: 'voice', label: 'AI voice agent', lo: 50, hi: 150, w: [2, 4] },
    { id: 'mobile', label: 'Mobile app (iOS + Android)', lo: 120, hi: 350, w: [6, 10] },
  ],
  addons: [
    { id: 'pay', label: 'Online payments (Razorpay / Stripe)', lo: 15, hi: 30, w: 0.5 },
    { id: 'meta', label: 'WhatsApp or Meta Lead Ads', lo: 15, hi: 35, w: 1 },
    { id: 'dialer', label: 'Telephony / dialer', lo: 25, hi: 60, w: 1 },
    { id: 'dash', label: 'Admin dashboard and reports', lo: 20, hi: 50, w: 1 },
    { id: 'ai', label: 'AI features (chat, scoring, summaries)', lo: 30, hi: 80, w: 1.5 },
    { id: 'lang', label: 'Multiple languages', lo: 10, hi: 25, w: 0.5 },
  ],
  scales: [
    { id: 's', label: 'Up to 50 users', k: 1 },
    { id: 'm', label: '50–500 users', k: 1.25 },
    { id: 'l', label: '500+ users', k: 1.6 },
  ],
}

export const FAQS = [
  { q: 'How much does a project cost?', a: 'Websites and automations start at ₹15,000 ($175), CRMs at ₹60,000 ($675) and web apps at ₹80,000 ($875). After a free call you get a fixed written quote within 48 hours.' },
  { q: 'How long until we are live?', a: 'Automation sprints take one to two weeks, CRMs three to six, and larger web or mobile apps six to ten. You see a working staging link every two weeks.' },
  { q: 'Who owns the code?', a: 'You do. Source code, hosting accounts and documentation are handed over when the final payment is made.' },
  { q: 'Do you work with businesses outside India?', a: 'Yes. We work with clients in India and the US over Google Meet, Zoom and WhatsApp, and invoice in rupees or dollars.' },
  { q: 'Can you connect our existing tools?', a: 'Usually, yes. We have integrated Meta Lead Ads, WhatsApp Cloud API, Razorpay, Zoom, Vicidial/GTI dialers, biometric devices and many REST APIs.' },
  { q: 'What happens after launch?', a: 'Every project includes a support window. After that, a monthly Care Plan covers monitoring, backups, fixes and new features.' },
]

export const PROMISES = [
  ['A fixed price in writing', 'You get it within 48 hours of the first call, before you pay anything.'],
  ['Pay as you see progress', 'Work is split into milestones, with a working link to try every two weeks.'],
  ['The code is yours', 'Source code, hosting and logins are handed over on final payment.'],
  ['Your data stays private', 'We sign an NDA whenever you want one.'],
]

