'use client'
import { useEffect } from 'react'
import Script from 'next/script'
import { rememberSource, track } from '@/lib/track'

// Paste the IDs in .env on the server, then rebuild. Any that are missing are simply not loaded.
const GA = process.env.NEXT_PUBLIC_GA_ID // G-XXXXXXX
const ADS = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID // AW-XXXXXXX
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID // digits only

export default function Analytics() {
  useEffect(() => {
    rememberSource()
    // One listener counts every WhatsApp, phone and email link on the site
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const page = window.location.pathname
      if (a.href.startsWith('https://wa.me/')) track('whatsapp_click', { page })
      else if (a.href.startsWith('tel:')) track('call_click', { page })
      else if (a.href.startsWith('mailto:')) track('email_click', { page })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  const googleId = GA || ADS
  return (
    <>
      {googleId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleId}`} strategy="afterInteractive" />
          <Script id="gtag" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());${GA ? `gtag('config','${GA}');` : ''}${ADS ? `gtag('config','${ADS}');` : ''}`}
          </Script>
        </>
      )}
      {PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  )
}
