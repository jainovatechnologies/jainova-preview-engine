'use client'

import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, CheckCircle2, Clock, MapPin } from 'lucide-react'
import { CARE_PATHWAYS, FIRST_SESSION_STEPS, VALUE_CARDS } from '../karma-data'
import { useKarmaA11y } from './karma-a11y-context'

gsap.registerPlugin(ScrollTrigger)

interface KarmaServicesPinProps {
  onSelectPathForBooking: (serviceTitle: string) => void
}

export function KarmaServicesPin({ onSelectPathForBooking }: KarmaServicesPinProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const stackRef = useRef<HTMLDivElement | null>(null)
  const { reduceMotion } = useKarmaA11y()

  const active = CARE_PATHWAYS[activeIdx] ?? CARE_PATHWAYS[0]

  useEffect(() => {
    if (reduceMotion || !stackRef.current) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.kc-stack-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scale: 0.94 - (cards.length - 1 - i) * 0.01,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 16%',
            end: 'bottom 16%',
            scrub: true,
          },
        })
      })
    }, stackRef)
    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <>
      {/* 1. Services We Provide — Clean Editorial Split */}
      <section
        id="services"
        className="border-b py-20 sm:py-28"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
              Services we provide
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Care shaped around what you&apos;re navigating.
            </h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left on Desktop: Sticky Editorial Detail Card */}
            <div className="order-2 lg:order-1 lg:sticky lg:top-28 lg:col-span-7">
              <div
                key={active.id}
                className="rounded-3xl border p-7 transition-opacity duration-150 sm:p-10"
                style={{
                  borderColor: 'var(--kc-border-strong)',
                  backgroundColor: 'var(--kc-surface)',
                }}
              >
                <div className="flex flex-wrap gap-2">
                  {active.affirmations.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: 'var(--kc-plum-soft)', color: 'var(--kc-plum)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--kc-terracotta)' }}>
                  {active.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--kc-ink-muted)' }}>
                  {active.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold" style={{ color: 'var(--kc-ink)' }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                    {active.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                    {active.modeLabel}
                  </span>
                </div>

                <div
                  className="mt-6 rounded-2xl border p-5"
                  style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--kc-sage)' }}>
                    What to expect in your first session
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {active.firstSessionExpect.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--kc-sage)' }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPathForBooking(active.title)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: 'var(--kc-plum)' }}
                >
                  Book {active.tabLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right on Desktop: Numbered Interactive Service Index (Natural Right-Hand Scroll/Hover Side) */}
            <div className="order-1 border-t lg:order-2 lg:col-span-5" style={{ borderColor: 'var(--kc-border-strong)' }}>
              {CARE_PATHWAYS.map((item, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className="group flex w-full items-center justify-between gap-4 border-b py-5 text-left transition-colors"
                    style={{ borderColor: 'var(--kc-border)' }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: isActive ? 'var(--kc-plum)' : 'var(--kc-ink-muted)' }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className="text-lg font-bold tracking-[-0.02em] transition-all sm:text-xl"
                        style={{
                          color: isActive ? 'var(--kc-ink)' : 'var(--kc-ink-muted)',
                          transform: isActive ? 'translateX(6px)' : 'none',
                        }}
                      >
                        {item.tabLabel}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform"
                      style={{
                        color: isActive ? 'var(--kc-plum)' : 'var(--kc-ink-muted)',
                        opacity: isActive ? 1 : 0.35,
                        transform: isActive ? 'translateX(4px)' : 'none',
                      }}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4-Step "What a First Session Feels Like" Calm Timeline */}
          <div className="mt-24 border-t pt-16" style={{ borderColor: 'var(--kc-border)' }}>
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-sage)' }}>
                Starting gently
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
                What a first session feels like.
              </h3>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FIRST_SESSION_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="rounded-3xl border p-6"
                  style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
                >
                  <span className="text-xs font-bold tracking-[0.2em]" style={{ color: 'var(--kc-plum)' }}>
                    {st.num}
                  </span>
                  <h4 className="mt-3 text-lg font-bold tracking-[-0.02em]">{st.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--kc-ink-muted)' }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. GSAP Sticky Stacked Values Deck (Warm Neutral Stone/Blush/Sage — Never Loud Primary Fill) */}
      <section
        className="border-b py-20 sm:py-28"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)' }}
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-terracotta)' }}>
              Our practice values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Five promises we hold in every room.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed sm:text-base" style={{ color: 'var(--kc-ink-muted)' }}>
              Scroll through the clinical ethics that guide every therapist, psychiatrist and
              workshop at Karma Care.
            </p>
          </div>

          <div ref={stackRef} className="space-y-6 lg:col-span-7">
            {VALUE_CARDS.map((card, i) => (
              <div
                key={card.id}
                className="kc-stack-card sticky rounded-3xl border p-7 sm:p-10 shadow-sm"
                style={{
                  top: `${96 + i * 18}px`,
                  backgroundColor: card.bg,
                  borderColor: 'rgba(35, 31, 48, 0.10)',
                  color: '#231F30',
                }}
              >
                <div className="flex items-center justify-between text-xs font-bold tracking-[0.2em] opacity-60">
                  <span>PROMISE {card.num}</span>
                  <span>KARMA CARE</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base opacity-80">
                  {card.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {card.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-white/75 px-3.5 py-1 text-xs font-semibold text-[#231F30]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
