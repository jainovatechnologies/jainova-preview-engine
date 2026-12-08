'use client'

import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, MapPin, Phone } from 'lucide-react'
import { ClasaThemeProvider, useClasaTheme } from './components/clasa-theme-context'
import { ClasaHeader } from './components/clasa-header'
import { ClasaHero } from './components/clasa-hero'
import { ClasaReels } from './components/clasa-reels'
import { ClasaStory } from './components/clasa-story'
import { ClasaMenu } from './components/clasa-menu'
import { ClasaVibeReviews } from './components/clasa-vibe-reviews'
import { ClasaReservationDrawer } from './components/clasa-reservation-drawer'
import { CLASA_INFO } from './clasa-data'

gsap.registerPlugin(ScrollTrigger)

interface ClasaHomeViewProps {
  brandQuery?: string | null
}

function ClasaHomeInner({ brandQuery }: ClasaHomeViewProps) {
  const { mode, isLocked } = useClasaTheme()
  const [cart, setCart] = useState<Record<string, number>>({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerTab, setDrawerTab] = useState<'table' | 'order'>('table')
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    document.title = 'CLASA CAFE — Coffee, Chai & Slow Jaipur Evenings | Nirman Nagar'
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

  // Pause Lenis immediately whenever any side drawer / modal is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (isLocked) lenis.stop()
    else lenis.start()
  }, [isLocked])

  const addItem = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  const removeItem = (id: string) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) - 1
      if (next <= 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: next }
    })
  }

  const openReserve = (tab: 'table' | 'order' = 'table') => {
    setDrawerTab(tab)
    setDrawerOpen(true)
  }

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  return (
    <>
      <ClasaHeader brandQuery={brandQuery} cartCount={cartCount} onOpenReserve={openReserve} />

      <main>
        <ClasaHero onOpenReserve={openReserve} />

        {/* Architectural Ticker Ribbon */}
        <div
          className="overflow-hidden border-y py-3.5 text-[11px] font-bold uppercase tracking-[0.24em]"
          style={{
            borderColor: 'var(--cc-border)',
            backgroundColor: 'var(--cc-surface)',
            color: 'var(--cc-gold)',
          }}
        >
          <div className="animate-marquee gap-10 px-6" style={{ animationDuration: '28s' }}>
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-10">
                <span>10:00 AM – 11:00 PM DAILY</span>
                <span className="opacity-35">✦</span>
                <span>4.6★ ON GOOGLE · 91 REVIEWS</span>
                <span className="opacity-35">✦</span>
                <span>PLOT 742, AJMER RD, NIRMAN NAGAR</span>
                <span className="opacity-35">✦</span>
                <span>COFFEE · ₹30 MASALA CHAI · LEMON RICE BOWLS · PASTAS</span>
                <span className="opacity-35">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* Real Instagram Reels Video Showcase */}
        <ClasaReels />

        {/* 10 AM -> 11 PM Editorial Day-to-Night Storytelling */}
        <ClasaStory onOpenReserve={openReserve} />

        {/* Specialty Coffee House Printed Menu Board */}
        <ClasaMenu
          cart={cart}
          onAdd={addItem}
          onRemove={removeItem}
          onOpenOrder={() => openReserve('order')}
        />

        {/* Courtyard Gallery, Private Events, 3D Reviews & Visit Us */}
        <ClasaVibeReviews onOpenReserve={openReserve} />
      </main>

      {/* Editorial Footer */}
      <footer
        className="border-t pb-24 pt-14 md:pb-14"
        style={{
          borderColor: 'var(--cc-border)',
          backgroundColor: 'var(--cc-surface-alt)',
          color: 'var(--cc-ink-muted)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src="/images/clasa/logo.png"
                alt="Clasa Cafe"
                className={`h-9 w-auto object-contain ${mode === 'dark' ? 'invert brightness-95' : ''}`}
              />
              <p className="mt-4 max-w-sm text-xs leading-relaxed">
                {CLASA_INFO.tagline} Jaipur’s sunlit canopy &amp; fairy-lit evening courtyard at Plot
                742, Ajmer Road, Nirman Nagar.
              </p>
            </div>

            <div className="space-y-2 text-xs md:col-span-4">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--cc-gold)' }}>
                Visit &amp; Contact
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <span>{CLASA_INFO.addressFull}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <a href={`tel:${CLASA_INFO.phoneRaw}`} className="hover:underline" style={{ color: 'var(--cc-ink)' }}>
                  {CLASA_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <a
                  href={CLASA_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: 'var(--cc-ink)' }}
                >
                  {CLASA_INFO.instagramHandle}
                </a>
              </p>
            </div>

            <div className="space-y-2 text-xs md:col-span-3">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--cc-gold)' }}>
                Hours
              </p>
              <p className="font-bold" style={{ color: 'var(--cc-ink)' }}>
                {CLASA_INFO.hours}
              </p>
              <p>Monday – Sunday</p>
              <p className="pt-2 text-[11px]">Dine-in · Takeaway · Private Courtyard</p>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px]"
            style={{ borderColor: 'var(--cc-border)' }}
          >
            <p>© {new Date().getFullYear()} Clasa Cafe, Jaipur. All rights reserved.</p>
            <a
              href="https://www.jainovatechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border px-3.5 py-1.5 font-semibold transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--cc-border-strong)', color: 'var(--cc-gold)' }}
            >
              Digital Experience Concept by Jainova Technologies
            </a>
          </div>
        </div>
      </footer>

      <ClasaReservationDrawer
        open={drawerOpen}
        initialTab={drawerTab}
        cart={cart}
        onAdd={addItem}
        onRemove={removeItem}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  )
}

export function ClasaHomeView({ brandQuery }: ClasaHomeViewProps) {
  return (
    <ClasaThemeProvider>
      <ClasaHomeInner brandQuery={brandQuery} />
    </ClasaThemeProvider>
  )
}
