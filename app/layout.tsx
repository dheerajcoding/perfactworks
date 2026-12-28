import type { Metadata, Viewport } from 'next'
// Fonts are self-hosted from npm (no Google Fonts request at build or at runtime)
import localFont from 'next/font/local'
import './globals.css'
import Analytics from '@/components/Analytics'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import SeoJsonLd from '@/components/SeoJsonLd'
import { generateOrganizationSchema, generateWebsiteSchema, generateCoreServiceSchemas, SITE_NAME } from '@/lib/seo'

const sans = localFont({ src: './fonts/sans.woff2', weight: '400 700', variable: '--font-sans', display: 'swap' })
const display = localFont({ src: './fonts/mona.woff2', weight: '400 800', variable: '--font-display', display: 'swap', declarations: [{ prop: 'font-stretch', value: '100% 125%' }] })
const serif = localFont({ src: './fonts/serif.woff2', weight: '400 600', variable: '--font-serif', display: 'swap', preload: false })

// Runs before the page paints, so visitors never see prices flip: India sees rupees, everyone else dollars
const currencyScript = `try{var c=localStorage.getItem('pw_cur');if(!c)c=/Kolkata|Calcutta/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)?'inr':'usd';document.documentElement.dataset.cur=c}catch(e){}`

export const metadata: Metadata = {
  title: 'PerfactWorks | Web, App & SEO Development Company',
  description: 'PerfactWorks is a premium technology partner delivering web development, app development, and SEO services for India and global businesses. Build faster, scale smarter, and grow revenue with performance-first engineering.',
  keywords: 'web development company, app development company, SEO services, custom software development, SaaS MVP development, technology consulting, India software agency, global software partner',
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  metadataBase: new URL('https://perfactworks.com'),
  icons: {
    icon: '/icon.png?v=2',
    shortcut: '/icon.png?v=2',
    apple: '/icon.png?v=2',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'PerfactWorks | Web, App & SEO Development Company',
    description: 'Premium web development, app development, and SEO services for India and global businesses. Build scalable digital products with PerfactWorks.',
    url: 'https://perfactworks.com',
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg?v=2',
        width: 1200,
        height: 630,
        alt: 'PerfactWorks - Web, App & SEO Development Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PerfactWorks | Web, App & SEO Development Company',
    description: 'Premium web development, app development, and SEO services for India and global businesses.',
    images: ['/og-image.jpg?v=2'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Add your real Search Console token here once you have it:
  // verification: { google: 'PASTE-TOKEN-FROM-SEARCH-CONSOLE' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebsiteSchema()
  const serviceSchemas = generateCoreServiceSchemas()

  return (
    <html lang="en" data-cur="inr" suppressHydrationWarning data-scroll-behavior="smooth" className={`scroll-smooth ${sans.variable} ${serif.variable} ${display.variable}`}>
      <body className="font-sans overflow-x-hidden bg-white text-slate-900 antialiased">
        <script dangerouslySetInnerHTML={{ __html: currencyScript }} />
        <SeoJsonLd data={[organizationSchema, websiteSchema, ...serviceSchemas]} />
        {children}
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  )
}