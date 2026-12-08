'use client'

import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, MapPin, Moon, Play, Star, Sun } from 'lucide-react'
import gsap from 'gsap'
import { CLASA_INFO } from '../clasa-data'
import { useClasaTheme } from './clasa-theme-context'

interface ClasaHeroProps {
  onOpenReserve: (tab?: 'table' | 'order') => void
}

export function ClasaHero({ onOpenReserve }: ClasaHeroProps) {
  const { mode, setMode } = useClasaTheme()
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.clasa-hero-in', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Pause hero video automatically when scrolled out of view so Reels play at 100% GPU speed
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.15 }
    )
    observer.observe(v)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
      style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            mode === 'light'
              ? 'radial-gradient(58% 48% at 84% 22%, rgba(212,164,90,0.14) 0%, transparent 72%)'
              : 'radial-gradient(58% 48% at 84% 22%, rgba(217,170,95,0.12) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy & Live Mood Switcher */}
          <div className="lg:col-span-6">
            <div
              className="clasa-hero-in inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <Star className="h-3.5 w-3.5 fill-[#D4A45A] text-[#D4A45A]" />
              <span>
                {CLASA_INFO.rating} ★ ({CLASA_INFO.reviewCount} Google Reviews)
              </span>
              <span className="opacity-35">·</span>
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--cc-gold)' }}>
                <MapPin className="h-3 w-3" />
                Plot 742, Nirman Nagar
              </span>
            </div>

            <h1 className="clasa-hero-in mt-6 text-[clamp(2.55rem,5.8vw,4.95rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              Coffee, chai &amp;
              <br />
              <span style={{ color: 'var(--cc-gold)' }}>slow Jaipur evenings.</span>
            </h1>

            <p
              className="clasa-hero-in mt-5 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--cc-ink-muted)' }}
            >
              Jaipur’s sunlit scalloped-canopy courtyard on Ajmer Road. Freshly poured rosette
              cappuccinos from <strong>10 AM</strong>, ₹30 masala chai at golden hour, and warm
              Edison fairy lights till <strong>11 PM</strong>.
            </p>

            {/* Primary CTAs */}
            <div className="clasa-hero-in mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenReserve('table')}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--cc-cta-bg)',
                  color: 'var(--cc-cta-fg)',
                }}
              >
                Reserve Courtyard Table
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#reels"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition-colors"
                style={{
                  borderColor: 'var(--cc-border-strong)',
                  backgroundColor: 'var(--cc-surface)',
                  color: 'var(--cc-ink)',
                }}
              >
                <Play className="h-3.5 w-3.5 fill-current" style={{ color: 'var(--cc-gold)' }} />
                Watch Cafe Reels
              </a>
            </div>

            {/* Interactive Mood Switcher */}
            <div
              className="clasa-hero-in mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border p-1.5"
              style={{
                borderColor: 'var(--cc-border)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <span
                className="px-2.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{ color: 'var(--cc-ink-muted)' }}
              >
                Mood
              </span>
              <button
                type="button"
                onClick={() => setMode('light')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: mode === 'light' ? 'var(--cc-cta-bg)' : 'transparent',
                  color: mode === 'light' ? 'var(--cc-cta-fg)' : 'var(--cc-ink-muted)',
                }}
              >
                <Sun className="h-3.5 w-3.5" />
                10 AM Canopy
              </button>
              <button
                type="button"
                onClick={() => setMode('dark')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: mode === 'dark' ? 'var(--cc-cta-bg)' : 'transparent',
                  color: mode === 'dark' ? 'var(--cc-cta-fg)' : 'var(--cc-ink-muted)',
                }}
              >
                <Moon className="h-3.5 w-3.5" />
                8 PM Fairy Lights
              </button>
            </div>

            {/* Clean Architectural Metrics */}
            <div
              className="clasa-hero-in mt-8 grid max-w-md grid-cols-3 gap-4 border-t pt-6"
              style={{ borderColor: 'var(--cc-border)' }}
            >
              <div>
                <p className="text-base font-extrabold sm:text-lg">10 AM – 11 PM</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                  Open Daily
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">₹400</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                  Avg. for Two
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">100% Veg</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                  Fresh Kitchen
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Asymmetric Bento Collage (Live Video + Day/Night Courtyard + Latte Art) */}
          <div className="clasa-hero-in lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Main Cinematic Live Video Frame */}
              <div
                className="relative col-span-7 overflow-hidden rounded-[1.75rem] border bg-[#141311] shadow-xl sm:col-span-7"
                style={{ borderColor: 'var(--cc-border)' }}
              >
                <div className="relative aspect-[3/4.3] w-full">
                  <video
                    ref={videoRef}
                    src="/videos/clasa/espresso-bar.mp4"
                    poster="/videos/clasa/espresso-bar.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(15,14,13,0.18) 0%, transparent 32%, rgba(15,14,13,0.82) 100%)',
                    }}
                  />
                  <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0F0E0D]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F5EFE6] backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ADE80]" />
                    Live Espresso Bar
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-[#F5EFE6]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C68E]">
                      @clasa_cafe
                    </p>
                    <p className="mt-0.5 text-sm font-bold leading-snug sm:text-base">
                      Fresh shots pulled from 10 AM
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Stacked Editorial Column: Courtyard Atmosphere + Latte Art Detail */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div
                  className="relative flex-1 overflow-hidden rounded-[1.75rem] border bg-[#141311]"
                  style={{ borderColor: 'var(--cc-border)' }}
                >
                  <img
                    src={mode === 'light' ? '/images/clasa/canopy-day.jpg' : '/images/clasa/night-patio.jpg'}
                    alt={mode === 'light' ? 'Sunlit scalloped canopy at Clasa Cafe' : 'Evening fairy lights at Clasa Cafe'}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-[#F5EFE6]"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(15,14,13,0.85) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8C68E]">
                      {mode === 'light' ? '10 AM Canopy' : '8 PM Lights'}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-tight">
                      {mode === 'light' ? 'Ivory draped patio' : 'Edison fairy lights'}
                    </p>
                  </div>
                </div>

                <div
                  className="relative h-[165px] overflow-hidden rounded-[1.75rem] border bg-[#141311] sm:h-[200px]"
                  style={{ borderColor: 'var(--cc-border)' }}
                >
                  <img
                    src="/images/clasa/latte-art.jpg"
                    alt="Rosette cappuccino poured at Clasa Cafe Jaipur"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-[#F5EFE6]"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(15,14,13,0.85) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8C68E]">
                      Signature Pour
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-tight">Cappuccino · ₹149</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
