'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Star } from 'lucide-react'
import { useKarmaA11y } from './karma-a11y-context'

gsap.registerPlugin(ScrollTrigger)

interface KarmaHeroProps {
  onOpenBooking: (presetService?: string) => void
}

// Heart silhouette (echoes the Karma Care logo) used as a CSS mask
const HEART_MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 90'%3E%3Cpath d='M50 88C20 62 2 44 2 26 2 12 13 2 26 2c10 0 19 6 24 14 5-8 14-14 24-14 13 0 24 10 24 24 0 18-18 36-48 62z'/%3E%3C/svg%3E\")"

const heartMaskStyle: React.CSSProperties = {
  WebkitMaskImage: HEART_MASK,
  maskImage: HEART_MASK,
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskSize: 'contain',
  maskSize: 'contain',
  WebkitMaskPosition: 'center',
  maskPosition: 'center',
}

export function KarmaHero({ onOpenBooking }: KarmaHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const heartRef = useRef<HTMLDivElement | null>(null)
  const rippleRef = useRef<HTMLDivElement | null>(null)
  const { reduceMotion } = useKarmaA11y()

  useEffect(() => {
    const hero = heroRef.current
    const heart = heartRef.current
    const ripple = rippleRef.current
    if (!hero || !heart || !ripple) return
    if (reduceMotion) {
      gsap.set(ripple, { display: 'none' })
      return
    }

    const ctx = gsap.context(() => {
      // Fast, snappy entrance choreography (instant first paint)
      gsap.from('.kc-h-line', {
        yPercent: 90,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      })
      gsap.from('.kc-h-fade', { y: 14, opacity: 0, duration: 0.55, stagger: 0.06, delay: 0.15, ease: 'power3.out' })
      gsap.from(heart, { scale: 0.88, opacity: 0, duration: 0.75, ease: 'power3.out', delay: 0.05 })
      gsap.from('.kc-underline path', {
        strokeDashoffset: 320,
        duration: 0.85,
        ease: 'power2.out',
        delay: 0.45,
      })

      // Pronoun chips drift gently
      gsap.utils.toArray<HTMLElement>('.kc-chip').forEach((chip, i) => {
        gsap.to(chip, {
          y: i % 2 === 0 ? -12 : 12,
          x: i % 2 === 0 ? 6 : -6,
          duration: 3.2 + i * 0.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })

      // Desktop only: pinned zoom-through. The heart blooms into the dark manifesto section.
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const cx = heart.offsetLeft + heart.offsetWidth / 2
        const cy = heart.offsetTop + heart.offsetHeight / 2
        const reach = Math.hypot(hero.offsetWidth, hero.offsetHeight)

        gsap.set(ripple, { clipPath: `circle(0px at ${cx}px ${cy}px)` })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        })

        tl.to('.kc-h-copy', { y: -70, opacity: 0, ease: 'none', duration: 0.5 }, 0)
          .to(heart, { scale: 1.18, ease: 'none', duration: 1 }, 0)
          .to('.kc-chip', { opacity: 0, ease: 'none', duration: 0.3 }, 0)
          .to(ripple, { clipPath: `circle(${reach}px at ${cx}px ${cy}px)`, ease: 'power1.in', duration: 0.8 }, 0.25)
          .to('.kc-cue', { opacity: 0, duration: 0.2 }, 0)
      })

      // Mobile: soft parallax only (no scroll trap)
      mm.add('(max-width: 1023px)', () => {
        gsap.set(ripple, { display: 'none' })
        gsap.to(heart, {
          y: -30,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    }, hero)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] overflow-hidden"
      style={{ backgroundColor: 'var(--kc-bg)' }}
    >
      {/* Zero-cost CSS radial-gradient atmosphere (replaces heavy GPU blur-[120px] filters!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 45% at 10% 35%, rgba(243,201,184,0.34) 0%, transparent 70%), radial-gradient(45% 45% at 88% 20%, rgba(207,195,243,0.34) 0%, transparent 70%), radial-gradient(40% 40% at 40% 90%, rgba(191,227,211,0.28) 0%, transparent 70%)',
        }}
      />

      {/* Copy */}
      <div className="kc-h-copy relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-4 pb-28 pt-32 sm:px-8 lg:max-w-[1400px] lg:pb-16 lg:pt-28">
        <div className="max-w-[780px] lg:w-[58%]">
          <div
            className="kc-h-fade inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
            style={{ borderColor: 'var(--kc-border-strong)', color: 'var(--kc-ink)', backgroundColor: 'var(--kc-surface)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ backgroundColor: 'var(--kc-sage)' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--kc-sage)' }} />
            </span>
            Now booking · Vasant Vihar &amp; online
          </div>

          <h1
            className="mt-6 text-[clamp(2.7rem,6.4vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            style={{ color: 'var(--kc-ink)' }}
          >
            <span className="block overflow-hidden pb-1">
              <span className="kc-h-line block">You don&apos;t have</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="kc-h-line block">to carry it all</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="kc-h-line relative inline-block" style={{ color: 'var(--kc-plum)' }}>
                alone.
                <svg
                  className="kc-underline absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 320 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 12 C 60 3, 120 3, 170 9 S 270 15, 317 5"
                    stroke="#D94B2B"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="320"
                    strokeDashoffset="0"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="kc-h-fade mt-7 max-w-[520px] text-base leading-relaxed sm:text-lg" style={{ color: 'var(--kc-ink-muted)' }}>
            Karma Center for Counselling &amp; Well-being is an inclusive, affirmative and holistic space,
            built for people who are often unseen.
          </p>

          <div className="kc-h-fade mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold text-white transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: 'var(--kc-plum)' }}
            >
              Book a confidential session
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#team"
              className="group inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-bold"
              style={{ color: 'var(--kc-ink)' }}
            >
              <span className="border-b-2 pb-0.5" style={{ borderColor: 'var(--kc-ink)' }}>
                Find your therapist
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <p className="kc-h-fade mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" style={{ fill: 'var(--kc-terracotta)', color: 'var(--kc-terracotta)' }} />
              4.7 on Google · 63 reviews
            </span>
            <span>Queer &amp; trans affirmative</span>
            <span>Trauma-informed</span>
            <span>Sliding scale</span>
          </p>
        </div>
      </div>

      {/* The Karma heart: a window into the sanctuary */}
      <div
        ref={heartRef}
        className="relative z-10 mx-auto -mt-16 mb-24 aspect-[100/90] w-[82vw] max-w-[520px] lg:absolute lg:right-[4vw] lg:top-1/2 lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[44vw] lg:max-w-[640px] lg:-translate-y-[46%]"
      >
        {/* Offset pride rim, echoing the logo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-[-3.5%] translate-y-[2.5%]"
          style={{
            ...heartMaskStyle,
            background: 'linear-gradient(135deg, #FF7A59 0%, #FFD166 32%, #2EC4B6 62%, #7B5CFF 100%)',
          }}
        />
        {/* Heart window */}
        <div className="kc-breathe absolute inset-0" style={heartMaskStyle}>
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"
            alt="A sunlit, calm counselling room in Vasant Vihar"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            className="kc-aurora absolute inset-0 mix-blend-soft-light"
            style={{
              opacity: 0.7,
              backgroundImage: 'linear-gradient(120deg,#FFB8A0,#FFE29A,#A8E6CF,#B7A6FF,#FFB8A0)',
            }}
          />
        </div>

        {/* Pronoun chips */}
        <span className="kc-chip absolute -left-2 top-[18%] rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold shadow-lg lg:-left-8" style={{ borderColor: 'var(--kc-border-strong)', color: '#231F30' }}>
          they / them
        </span>
        <span className="kc-chip absolute -right-1 top-[8%] rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold shadow-lg lg:-right-6" style={{ borderColor: 'var(--kc-border-strong)', color: '#231F30' }}>
          she / her
        </span>
        <span className="kc-chip absolute -right-2 bottom-[26%] rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold shadow-lg lg:-right-8" style={{ borderColor: 'var(--kc-border-strong)', color: '#231F30' }}>
          he / him
        </span>
        <span className="kc-chip absolute -left-1 bottom-[14%] rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-lg lg:-left-10" style={{ backgroundColor: '#231F30' }}>
          all pronouns welcome
        </span>
      </div>

      {/* Scroll cue */}
      <div className="kc-cue absolute bottom-6 left-4 z-10 hidden items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] sm:left-8 lg:flex" style={{ color: 'var(--kc-ink-muted)' }}>
        <span className="relative block h-10 w-px overflow-hidden" style={{ backgroundColor: 'var(--kc-border-strong)' }}>
          <span className="absolute inset-x-0 top-0 h-4 animate-bounce" style={{ backgroundColor: 'var(--kc-ink)' }} />
        </span>
        Scroll
      </div>

      {/* Ink ripple: grows out of the heart into the next section */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{ backgroundColor: '#17131F', clipPath: 'circle(0px at 70% 50%)' }}
      />
    </section>
  )
}
