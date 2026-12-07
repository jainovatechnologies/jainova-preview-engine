import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import {
  Cinzel,
  DM_Sans,
  Instrument_Serif,
  Inter,
  Jost,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import './globals.css'
import { resolveBrand } from '@/src/config/brand.config'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dmsans',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers()
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')
  const brand = resolveBrand({ host })

  return {
    title: `${brand.brand.name} — ${brand.brand.tagline}`,
    description: `${brand.brand.tagline} · ${brand.brand.address}. Interactive live preview crafted by Jainova Technologies.`,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${brand.brand.name} — ${brand.brand.tagline}`,
      description: brand.hero.subheadline,
      type: 'website',
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const fontVars = [
    jakarta.variable,
    inter.variable,
    jost.variable,
    cinzel.variable,
    instrumentSerif.variable,
    dmSans.variable,
  ].join(' ')

  return (
    <html lang="en" className={fontVars}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
