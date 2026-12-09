'use client'

import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, MapPin, Phone, Youtube } from 'lucide-react'
import { TTThemeProvider, useTTTheme } from './components/tt-theme-context'
import { TTHeader } from './components/tt-header'
import { TTHero } from './components/tt-hero'
import { TTReels } from './components/tt-reels'
import { TTServices } from './components/tt-services'
import { TTProcessReviews } from './components/tt-process-reviews'
import { TTAuditDrawer } from './components/tt-audit-drawer'
import { TT_INFO } from './tt-data'

gsap.registerPlugin(ScrollTrigger)

interface TTHomeViewProps {
  brandQuery?: string | null
}

function TTHomeInner({ brandQuery }: TTHomeViewProps) {
  const { isLocked } = useTTTheme()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [presetService, setPresetService] = useState<string | undefined>(undefined)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    document.title = 'TOP THOUGHT — Think Digital. Grow Beyond. | Digital Agency Jaipur'
  }, [])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (isLocked) lenis.stop()
    else lenis.start()
  }, [isLocked])

  const openAudit = (service?: string) => {
    setPresetService(service)
    setDrawerOpen(true)
  }

  return (
    <>
      <TTHeader brandQuery={brandQuery} onOpenAudit={openAudit} />

      <main>
        <TTHero onOpenAudit={openAudit} />

        {/* Architectural Agency Ticker */}
        <div
          className="overflow-hidden border-y py-3.5 text-[11px] font-bold uppercase tracking-[0.24em]"
          style={{
            borderColor: 'var(--tt-border)',
            backgroundColor: 'var(--tt-surface)',
            color: 'var(--tt-gold)',
          }}
        >
          <div className="animate-marquee gap-10 px-6" style={{ animationDuration: '28s' }}>
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-10">
                <span>THINK DIGITAL. GROW BEYOND.</span>
                <span className="opacity-35">✦</span>
                <span>SOCIAL MEDIA · META &amp; GOOGLE ADS · BRANDING</span>
                <span className="opacity-35">✦</span>
                <span>IN-HOUSE CONTENT &amp; PODCAST STUDIO · JAIPUR</span>
                <span className="opacity-35">✦</span>
                <span>WEB &amp; SEO · LEAD GENERATION</span>
                <span className="opacity-35">✦</span>
              </div>
            ))}
          </div>
        </div>

        <TTReels />

        <TTServices onOpenAudit={openAudit} />

        <TTProcessReviews onOpenAudit={openAudit} />
      </main>

      {/* Footer */}
      <footer
        className="border-t pb-24 pt-14 md:pb-14"
        style={{
          borderColor: 'var(--tt-border)',
          backgroundColor: 'var(--tt-bg)',
          color: 'var(--tt-ink-muted)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/top-thought/logo.jpg"
                  alt="Top Thought"
                  className="h-10 w-10 rounded-full border border-black/10 object-cover"
                />
                <div>
                  <span className="block text-base font-extrabold tracking-[0.06em]" style={{ color: 'var(--tt-ink)' }}>
                    TOP THOUGHT
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--tt-gold)' }}>
                    {TT_INFO.tagline}
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed">{TT_INFO.bio}</p>
            </div>

            <div className="space-y-2 text-xs md:col-span-4">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--tt-gold)' }}>
                Connect
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--tt-gold)' }} />
                <span>{TT_INFO.area}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--tt-gold)' }} />
                <a href={`tel:${TT_INFO.phoneRaw}`} className="hover:underline" style={{ color: 'var(--tt-ink)' }}>
                  {TT_INFO.phoneDisplay}
                </a>
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={TT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                  style={{ color: 'var(--tt-ink)' }}
                >
                  <Instagram className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
                  {TT_INFO.instagramHandle}
                </a>
                <a
                  href={TT_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                  style={{ color: 'var(--tt-ink)' }}
                >
                  <Youtube className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
                  YouTube
                </a>
              </div>
            </div>

            <div className="space-y-2 text-xs md:col-span-3">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--tt-gold)' }}>
                Studio Hours
              </p>
              <p className="font-bold" style={{ color: 'var(--tt-ink)' }}>
                {TT_INFO.hours}
              </p>
              <p>Sunday Closed</p>
              <p className="pt-2 text-[11px]">Social · Ads · Branding · Podcast · Web</p>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px]"
            style={{ borderColor: 'var(--tt-border)' }}
          >
            <p>© {new Date().getFullYear()} TOP THOUGHT, Jaipur. All rights reserved.</p>
            <a
              href="https://www.jainovatechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border px-3.5 py-1.5 font-semibold transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--tt-border-strong)', color: 'var(--tt-gold)' }}
            >
              Digital Experience Concept by Jainova Technologies
            </a>
          </div>
        </div>
      </footer>

      <TTAuditDrawer
        open={drawerOpen}
        initialService={presetService}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  )
}

export function TTHomeView({ brandQuery }: TTHomeViewProps) {
  return (
    <TTThemeProvider>
      <TTHomeInner brandQuery={brandQuery} />
    </TTThemeProvider>
  )
}
