import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import { SITE } from '@/lib/content'

export const metadata: Metadata = {
  title:       `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  metadataBase: new URL('https://nexus-landing.vercel.app'),
  openGraph: {
    title:       `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type:        'website',
    url:         'https://nexus-landing.vercel.app',
    images: [{ url: '/preview.png', width: 1200, height: 630, alt: `${SITE.name} preview` }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images:      ['/preview.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
