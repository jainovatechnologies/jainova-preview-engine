'use client'

import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, MapPin, Sparkles, Star } from 'lucide-react'
import gsap from 'gsap'
import { AVIDAY_INFO } from '../aviday-data'
import { useAvidayTheme } from './aviday-theme-context'

interface AvidayHeroProps {
  onOpenDemo: (presetTrack?: string) => void
}

export function AvidayHero({ onOpenDemo }: AvidayHeroProps) {
  const { mode } = useAvidayTheme()
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.av-hero-in', {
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

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
      style={{ backgroundColor: 'var(--av-bg)', color: 'var(--av-ink)' }}
    >
      {/* Subtle Brand Gradient Atmosphere matching the official AVIDAY ribbon */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            mode === 'light'
              ? 'radial-gradient(52% 45% at 86% 18%, rgba(249,115,22,0.12) 0%, rgba(225,29,72,0.05) 45%, transparent 72%)'
              : 'radial-gradient(52% 45% at 86% 18%, rgba(249,115,22,0.16) 0%, rgba(37,99,235,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-6">
            <div
              className="av-hero-in inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
              <span style={{ color: 'var(--av-accent)' }}>FREE 3-Day Demo Classes</span>
              <span className="opacity-30">·</span>
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--av-ink-muted)' }}>
                <MapPin className="h-3 w-3" />
                Amrapali Circle, Vaishali Nagar
              </span>
            </div>

            <h1 className="av-hero-in mt-6 text-[clamp(2.65rem,6vw,5.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Creativity se
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(95deg, #2563EB 0%, #E11D48 48%, #F97316 100%)',
                }}
              >
                career tak.
              </span>
            </h1>

            <p
              className="av-hero-in mt-5 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--av-ink-muted)' }}
            >
              100% practical lab training in <strong>Video Editing, VFX, Graphic Design, Filmmaking
              &amp; AI Creative Tools</strong> — mentored by <strong>{AVIDAY_INFO.mentorName}</strong>{' '}
              inside a real working Jaipur studio co-powered by{' '}
              <strong>{AVIDAY_INFO.sisterAgency}</strong>.
            </p>

            {/* Primary CTAs */}
            <div className="av-hero-in mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDemo()}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--av-cta-bg)',
                  color: 'var(--av-cta-fg)',
                }}
              >
                Book Free 3-Day Demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--av-border-strong)',
                  backgroundColor: 'var(--av-surface)',
                  color: 'var(--av-ink)',
                }}
              >
                Explore 5 Tracks
              </a>
            </div>

            {/* Key Differentiator Strip */}
            <div
              className="av-hero-in mt-9 grid max-w-lg grid-cols-3 gap-4 border-t pt-6"
              style={{ borderColor: 'var(--av-border)' }}
            >
              <div>
                <p className="text-base font-extrabold sm:text-lg">100% Lab</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
                  Zero Boring Theory
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">3 Months</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
                  Fast-Track Batches
                </p>
              </div>
              <div>
                <p className="text-base font-extrabold sm:text-lg">Top Thought</p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
                  Live Agency Exposure
                </p>
              </div>
            </div>
          </div>

          {/* Right: Asymmetric 3-Panel Studio Bento (Real Aviday Lab + Camera BTS + Editing Floor) */}
          <div className="av-hero-in lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Main Lab Showcase */}
              <div
                className="relative col-span-7 min-h-[330px] overflow-hidden rounded-[1.75rem] border bg-[#111116] shadow-xl sm:min-h-[450px]"
                style={{ borderColor: 'var(--av-border)' }}
              >
                <img
                  src="/images/aviday/lab-students.jpg"
                  alt="Students learning editing and graphic design at Aviday Institute lab in Vaishali Nagar"
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,11,16,0.16) 0%, transparent 35%, rgba(11,11,16,0.88) 100%)',
                  }}
                />
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0B0B10]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                  <Star className="h-3 w-3 fill-[#F97316] text-[#F97316]" />
                  Hands-On Lab
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FB923C]">
                    Premiere · After Effects · AI
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-snug sm:text-base">
                    Build a real client portfolio in 90 days
                  </p>
                </div>
              </div>

              {/* Right Stacked Studio Column */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <div
                  className="relative min-h-[160px] flex-1 overflow-hidden rounded-[1.75rem] border bg-[#111116] sm:min-h-[220px]"
                  style={{ borderColor: 'var(--av-border)' }}
                >
                  <img
                    src="/images/aviday/camera-bts.jpg"
                    alt="Camera and studio lighting behind the scenes at Aviday Institute"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-white"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(11,11,16,0.86) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FB923C]">
                      Live Production
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-tight">Camera, Lights &amp; VFX</p>
                  </div>
                </div>

                <div
                  className="relative h-[160px] overflow-hidden rounded-[1.75rem] border bg-[#111116] sm:h-[215px]"
                  style={{ borderColor: 'var(--av-border)' }}
                >
                  <img
                    src="/images/aviday/lab-wide.jpg"
                    alt="Aviday Institute widescreen editing lab in Vaishali Nagar Jaipur"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-white"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(11,11,16,0.88) 100%)',
                    }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FB923C]">
                      Aviday × Top Thought
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-tight">Studio Editing Floor</p>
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
