import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Instrument_Sans } from 'next/font/google'
import './globals.css'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://isaac.social'),
  title: {
    default: 'Isaac — The Social Catalyst',
    template: '%s · Isaac',
  },
  description:
    'Isaac is an AI Social Catalyst. It learns your brand, plans your campaigns, creates the content, publishes across 14 channels, and keeps improving every post.',
  keywords: [
    'AI social media',
    'campaign planning',
    'brand DNA',
    'editorial calendar',
    'social media automation',
    'content optimisation',
  ],
  icons: {
    icon: [
      { url: '/icons/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    title: 'Isaac — The Social Catalyst',
    description:
      'Great marketing is governed by patterns, not luck. Isaac turns scattered ideas into intelligent, high-performing campaigns.',
    siteName: 'Isaac',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isaac — The Social Catalyst',
    description:
      'Great marketing is governed by patterns, not luck. Isaac turns scattered ideas into intelligent, high-performing campaigns.',
  },
}

export const viewport: Viewport = {
  themeColor: '#05080f',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-catalyst-primary focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
