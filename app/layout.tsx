import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nexus — Ship faster with AI',
  description: 'The AI-native platform that helps engineering teams ship 10x faster.',
  openGraph: {
    title: 'Nexus — Ship faster with AI',
    description: 'The AI-native platform that helps engineering teams ship 10x faster.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
