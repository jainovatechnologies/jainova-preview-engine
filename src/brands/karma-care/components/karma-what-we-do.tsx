'use client'

import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { useKarmaA11y } from './karma-a11y-context'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    num: '01',
    tag: 'WHAT WE DO · INCLUSIVE BY DESIGN',
    title: 'Mental health care where you never have to shrink or explain your identity.',
    desc: 'Rooted in intersectional feminist and social-justice ethics — we hold space for your whole lived reality without clinical coldness or judgment.',
    color: '#5B2C86',
  },
  {
    num: '02',
    tag: 'QUEER, TRANS, POLY & KINK AFFIRMATIVE',
    title: 'Explicitly trained in QACP & affirmative relational psychology.',
    desc: 'Whether you are navigating gender identity, queer relationships, ethical non-monogamy, or family boundaries, our clinicians meet you with deep competence.',
    color: '#D94B2B',
  },
  {
    num: '03',
    tag: 'TRAUMA-INFORMED & HOLISTIC',
    title: 'Therapy, psychiatry, child play therapy & supervision under one roof.',
    desc: 'Collaborative psychologists, RCI-registered rehabilitation counselors, and MD psychiatrists working together — in Vasant Vihar & online across India.',
    color: '#2F5D50',
  },
]

interface KarmaWhatWeDoProps {
  onOpenBooking: (service?: string) => void
}

export function KarmaWhatWeDo({ onOpenBooking }: KarmaWhatWeDoProps) {
  const stageRef = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const { reduceMotion } = useKarmaA11y()

  useEffect(() => {
    if (reduceMotion) return
    const stage = stageRef.current
    if (!stage) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 1.0,
          onUpdate: (self) => {
            const p = self.progress
            if (p < 0.34) setActiveIdx(0)
            else if (p < 0.68) setActiveIdx(1)
            else setActiveIdx(2)
          },
        },
      })

      if (progressRef.current) {
        tl.fromTo(progressRef.current, { scaleX: 0.15 }, { scaleX: 1, ease: 'none' })
      }
    })

    return () => mm.revert()
  }, [reduceMotion])

  const current = PILLARS[activeIdx]

  return (
    <section
      id="what-we-do"
      ref={stageRef}
      className="relative overflow-hidden border-b transition-colors duration-700"
      style={{
        borderColor: 'var(--kc-border)',
        background: 'linear-gradient(135deg, #5636C7 0%, #6B4CE6 55%, #4A2EA8 100%)',
        color: '#FFFFFF',
      }}
    >
      {/* Dynamic Ambient Color Shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: current.color }}
      />

      {/* Desktop: GSAP Pinned Kinetic Manifesto Stage */}
      <div className="hidden lg:flex min-h-screen flex-col justify-between mx-auto max-w-7xl px-8 py-14">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.22em] text-white/50">
          <span>WHAT WE DO · KARMA CARE</span>
          <span>SCROLL TO EXPLORE ({current.num} / 03)</span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-12">
          <div className="col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5A893]">
              {current.tag}
            </p>
            <h2 className="mt-4 text-4xl xl:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em]">
              {current.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75">
              {current.desc}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#4A2EA8] transition-transform hover:scale-[1.02]"
            >
              Start Your Care Journey
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="col-span-4 space-y-3">
            {PILLARS.map((p, idx) => (
              <button
                key={p.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="w-full rounded-2xl border p-5 text-left transition-all"
                style={{
                  borderColor:
                    idx === activeIdx ? 'rgba(245,168,147,0.7)' : 'rgba(255,255,255,0.12)',
                  backgroundColor:
                    idx === activeIdx ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#F5A893]">
                  {p.num}
                </span>
                <p className="mt-1 text-sm font-bold leading-snug text-white">
                  {p.tag.split('·')[1]?.trim() || p.tag}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="h-[2px] w-full bg-white/15">
            <div
              ref={progressRef}
              className="h-full origin-left bg-[#D94B2B]"
              style={{ transform: 'scaleX(0.15)' }}
            />
          </div>
        </div>
      </div>

      {/* Mobile: Clean Stacked Interactive Cards */}
      <div className="px-4 py-14 lg:hidden">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5A893]">
          WHAT WE DO
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em]">
          Inclusive, Affirmative &amp; Holistic
        </h2>
        <div className="mt-6 space-y-4">
          {PILLARS.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl border border-white/15 bg-white/5 p-5"
            >
              <span className="text-xs font-bold text-[#F5A893]">{p.num}</span>
              <h3 className="mt-1.5 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
