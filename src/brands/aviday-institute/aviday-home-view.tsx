'use client'

import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, MapPin, Phone, Youtube } from 'lucide-react'
import { AvidayThemeProvider, useAvidayTheme } from './components/aviday-theme-context'
import { AvidayHeader } from './components/aviday-header'
import { AvidayHero } from './components/aviday-hero'
import { AvidayPrograms } from './components/aviday-programs'
import { AvidayStudioReviews } from './components/aviday-studio-reviews'
import { AvidayDemoDrawer } from './components/aviday-demo-drawer'
import { AVIDAY_INFO } from './aviday-data'

gsap.registerPlugin(ScrollTrigger)

interface AvidayHomeViewProps {
  brandQuery?: string | null
}

function AvidayHomeInner({ brandQuery }: AvidayHomeViewProps) {
  const { isLocked } = useAvidayTheme()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [presetTrack, setPresetTrack] = useState<string | undefined>(undefined)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    document.title = 'AVIDAY Institute of Multimedia & Animation — Vaishali Nagar, Jaipur'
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

  const openDemo = (track?: string) => {
    setPresetTrack(track)
    setDrawerOpen(true)
  }

  return (
    <>
      <AvidayHeader brandQuery={brandQuery} onOpenDemo={openDemo} />

      <main>
        <AvidayHero onOpenDemo={openDemo} />

        {/* Architectural Skills Ticker */}
        <div
          className="overflow-hidden border-y py-3.5 text-[11px] font-bold uppercase tracking-[0.24em]"
          style={{
            borderColor: 'var(--av-border)',
            backgroundColor: 'var(--av-surface)',
            color: 'var(--av-accent)',
          }}
        >
          <div className="animate-marquee gap-10 px-6" style={{ animationDuration: '28s' }}>
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-10">
                <span>FREE 3-DAY DEMO CLASSES</span>
                <span className="opacity-35">✦</span>
                <span>PREMIERE PRO · AFTER EFFECTS · PHOTOSHOP · VFX</span>
                <span className="opacity-35">✦</span>
                <span>AMRAPALI CIRCLE, VAISHALI NAGAR, JAIPUR</span>
                <span className="opacity-35">✦</span>
                <span>CO-POWERED BY TOP THOUGHT AGENCY</span>
                <span className="opacity-35">✦</span>
              </div>
            ))}
          </div>
        </div>

        <AvidayPrograms onOpenDemo={openDemo} />

        <AvidayStudioReviews onOpenDemo={openDemo} />
      </main>

      {/* Footer */}
      <footer
        className="border-t pb-24 pt-14 md:pb-14"
        style={{
          borderColor: 'var(--av-border)',
          backgroundColor: 'var(--av-surface-alt)',
          color: 'var(--av-ink-muted)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <img src="/images/aviday/logo.png" alt="Aviday Institute" className="h-9 w-9 object-contain" />
                <div>
                  <span className="block text-base font-extrabold tracking-tight" style={{ color: 'var(--av-ink)' }}>
                    AVIDAY INSTITUTE
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em]">
                    Multimedia, VFX &amp; Animation
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed">
                {AVIDAY_INFO.tagline} Practical creative education in Vaishali Nagar, Jaipur — co-powered
                by sister agency <strong>{AVIDAY_INFO.sisterAgency}</strong>.
              </p>
            </div>

            <div className="space-y-2 text-xs md:col-span-4">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--av-accent)' }}>
                Campus &amp; Admissions
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--av-accent)' }} />
                <span>{AVIDAY_INFO.addressFull}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--av-accent)' }} />
                <a href={`tel:${AVIDAY_INFO.phoneRaw}`} className="hover:underline" style={{ color: 'var(--av-ink)' }}>
                  {AVIDAY_INFO.phoneDisplay}
                </a>
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={AVIDAY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                  style={{ color: 'var(--av-ink)' }}
                >
                  <Instagram className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
                  {AVIDAY_INFO.instagramHandle}
                </a>
                <a
                  href={AVIDAY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                  style={{ color: 'var(--av-ink)' }}
                >
                  <Youtube className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
                  YouTube
                </a>
              </div>
            </div>

            <div className="space-y-2 text-xs md:col-span-3">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--av-accent)' }}>
                Timings
              </p>
              <p className="font-bold" style={{ color: 'var(--av-ink)' }}>
                {AVIDAY_INFO.hours}
              </p>
              <p>Sunday Closed</p>
              <p className="pt-2 text-[11px]">Free 3-Day Practical Demo Available</p>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px]"
            style={{ borderColor: 'var(--av-border)' }}
          >
            <p>© {new Date().getFullYear()} {AVIDAY_INFO.fullName}, Jaipur.</p>
            <a
              href="https://www.jainovatechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border px-3.5 py-1.5 font-semibold transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--av-border-strong)', color: 'var(--av-accent)' }}
            >
              Digital Experience Concept by Jainova Technologies
            </a>
          </div>
        </div>
      </footer>

      <AvidayDemoDrawer
        open={drawerOpen}
        initialTrack={presetTrack}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  )
}

export function AvidayHomeView({ brandQuery }: AvidayHomeViewProps) {
  return (
    <AvidayThemeProvider>
      <AvidayHomeInner brandQuery={brandQuery} />
    </AvidayThemeProvider>
  )
}
