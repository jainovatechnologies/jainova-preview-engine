'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MANIFESTO_WORDS } from '../karma-data'
import { useKarmaA11y } from './karma-a11y-context'

gsap.registerPlugin(ScrollTrigger)

const VELOCITY_ITEMS = [
  'Queer & Trans Affirmative',
  'Sex-Positive',
  'Kink & Poly Affirmative',
  'Trauma-Informed',
  'Intersectional',
  'Sliding Scale Accessible',
  'Vasant Vihar & Online',
]

export function KarmaManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const marqueeRef = useRef<HTMLDivElement | null>(null)
  const { reduceMotion } = useKarmaA11y()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reduceMotion) return

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.kc-m-word')
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      )

      if (marqueeRef.current) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = Math.max(-12, Math.min(12, self.getVelocity() / 180))
            gsap.to(marqueeRef.current, {
              skewX: vel * -0.6,
              duration: 0.35,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <section
      id="what-we-do"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
      style={{ backgroundColor: '#17131F', color: '#F4EEE6' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B9A4E8]">
          What we stand for
        </p>

        <p className="mt-8 text-[clamp(1.75rem,4.1vw,3.4rem)] font-bold leading-[1.22] tracking-[-0.03em]">
          {MANIFESTO_WORDS.map((item, idx) => (
            <span
              key={idx}
              className="kc-m-word mr-[0.28em] inline-block"
              style={{
                opacity: reduceMotion ? 1 : 0.16,
                color: item.hl ? '#E88A6F' : '#F4EEE6',
              }}
            >
              {item.w}
            </span>
          ))}
        </p>
      </div>

      {/* Subtle Scroll-Velocity Skewed Values Ribbon */}
      <div className="mt-20 overflow-hidden border-y border-white/10 py-5">
        <div
          ref={marqueeRef}
          className="animate-marquee flex items-center gap-10 whitespace-nowrap text-xs font-bold uppercase tracking-[0.24em] text-white/65 will-change-transform"
        >
          {[0, 1, 2].map((loop) => (
            <span key={loop} className="inline-flex items-center gap-10">
              {VELOCITY_ITEMS.map((label) => (
                <span key={`${loop}-${label}`} className="inline-flex items-center gap-10">
                  <span>{label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6B4CE6]" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
