'use client'

import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, Instagram, MapPin, Play } from 'lucide-react'
import gsap from 'gsap'
import { TT_INFO } from '../tt-data'
import { useTTTheme } from './tt-theme-context'

interface TTHeroProps {
  onOpenAudit: (presetService?: string) => void
}

export function TTHero({ onOpenAudit }: TTHeroProps) {
  const { mode } = useTTTheme()
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.tt-hero-in', {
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

  // Auto-pause hero video when scrolled off-screen so lower Reels run at 100% butter-smooth speed
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.15 }
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
      style={{ backgroundColor: 'var(--tt-bg)', color: 'var(--tt-ink)' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            mode === 'light'
              ? 'radial-gradient(56% 48% at 86% 20%, rgba(166,120,34,0.12) 0%, transparent 72%)'
              : 'radial-gradient(56% 48% at 86% 20%, rgba(224,180,84,0.14) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Agency Positioning */}
          <div className="lg:col-span-6">
            <div
              className="tt-hero-in inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold"
              style={{
                borderColor: 'var(--tt-border-strong)',
                backgroundColor: 'var(--tt-surface)',
              }}
            >
              <Instagram className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
              <span>{TT_INFO.instagramHandle}</span>
              <span className="opacity-30">·</span>
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--tt-gold)' }}>
                <MapPin className="h-3 w-3" />
                {TT_INFO.city}
              </span>
            </div>

            <h1 className="tt-hero-in mt-6 text-[clamp(2.7rem,6vw,5.15rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Think digital.
              <br />
              <span style={{ color: 'var(--tt-gold)' }}>Grow beyond.</span>
            </h1>

            <p
              className="tt-hero-in mt-5 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--tt-ink-muted)' }}
            >
              We turn Jaipur &amp; Pan-India businesses into category leaders through{' '}
              <strong>Social Media, Meta &amp; Google Ads, Branding, In-House Studio Production,
              Web &amp; SEO</strong> — engineered for real leads, not vanity metrics.
            </p>

            {/* Primary CTAs */}
            <div className="tt-hero-in mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--tt-cta-bg)',
                  color: 'var(--tt-cta-fg)',
                }}
              >
                Book Free Brand Audit
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#reels"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--tt-border-strong)',
                  backgroundColor: 'var(--tt-surface)',
                  color: 'var(--tt-ink)',
                }}
              >
                <Play className="h-3.5 w-3.5 fill-current" style={{ color: 'var(--tt-gold)' }} />
                Watch Studio Reels
              </a>
            </div>

            {/* Agency Proof Strip */}
            <div
              className="tt-hero-in mt-9 grid max-w-lg grid-cols-3 gap-4 border-t pt-6"
              style={{ borderColor: 'var(--tt-border)' }}
            >
              <div>
                <p className="text-base font-extrabold sm:text-lg">100K+</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
                  Top Reel Reach
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">{TT_INFO.followers}</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
                  IG Community
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">In-House</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
                  Shoot &amp; Ad Studio
                </p>
              </div>
            </div>
          </div>

          {/* Right: Asymmetric 3-Panel Studio Showreel Bento (Edge-to-edge, ZERO gaps) */}
          <div className="tt-hero-in lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Main Live Studio Reel */}
              <div
                className="relative col-span-7 min-h-[340px] overflow-hidden rounded-[1.75rem] border bg-[#0F0F12] shadow-xl sm:min-h-[460px]"
                style={{ borderColor: 'var(--tt-border)' }}
              >
                <video
                  ref={videoRef}
                  src="/videos/top-thought/brand-growth.mp4"
                  poster="/videos/top-thought/brand-growth.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,10,12,0.22) 0%, transparent 32%, rgba(10,10,12,0.88) 100%)',
                  }}
                />
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0C]/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ADE80]" />
                  Live Showreel
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E0B454]">
                    19.5K Views · @top_thought_official
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-snug sm:text-base">
                    Turn brand visibility into real revenue
                  </p>
                </div>
              </div>

              {/* Right Stacked Studio Column */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div
                  className="relative min-h-[165px] flex-1 overflow-hidden rounded-[1.75rem] border bg-[#0F0F12] sm:min-h-[222px]"
                  style={{ borderColor: 'var(--tt-border)' }}
                >
                  <img
                    src="/images/top-thought/camera-bts.jpg"
                    alt="Top Thought camera and lighting studio setup in Jaipur"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-white"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(10,10,12,0.88) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E0B454]">
                      Production Floor
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-tight">Camera, Lights &amp; Crew</p>
                  </div>
                </div>

                <div
                  className="relative h-[165px] overflow-hidden rounded-[1.75rem] border bg-[#0F0F12] sm:h-[222px]"
                  style={{ borderColor: 'var(--tt-border)' }}
                >
                  <img
                    src="/videos/top-thought/podcast-craft.jpg"
                    alt="Top Thought podcast and brand storytelling studio in Jaipur"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-white"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(10,10,12,0.88) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E0B454]">
                      Authority Content
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-tight">Podcasts &amp; Pro Edits</p>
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
