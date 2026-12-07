'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Clock, ShieldCheck, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface VvShowroomStoryProps {
  brand: BrandConfig
}

export function VvShowroomStory({ brand }: VvShowroomStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imgWrapRef = useRef<HTMLDivElement | null>(null)
  const [activeRev, setActiveRev] = useState(0)
  const [revPaused, setRevPaused] = useState(false)

  const reviewItems = brand.reviews?.items ?? []
  const revCount = reviewItems.length

  useEffect(() => {
    if (revCount <= 1 || revPaused) return
    const timer = window.setInterval(() => {
      setActiveRev((i) => (i + 1) % revCount)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [revCount, revPaused])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgWrapRef.current) {
        gsap.fromTo(
          imgWrapRef.current,
          { clipPath: 'inset(18% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: imgWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const story = brand.story
  if (!story) return null

  const visitUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hi ${brand.brand.name} 👋 I'd like to visit Shop S14, Dubai Bazar, WTP Mall, Jaipur or place a prepaid order.`
  )

  return (
    <section id="showroom" ref={sectionRef} className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left GSAP Clip-Path Editorial Image */}
          <div ref={imgWrapRef} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              <div
                className="col-span-8 aspect-[3/4] overflow-hidden border"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <img
                  src={story.image}
                  alt="Videshi Vastra WTP Mall Flagship"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="col-span-4 space-y-3 sm:space-y-4">
                <div
                  className="aspect-[3/4] overflow-hidden border"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <img
                    src={story.secondaryImage}
                    alt="Imported embroidered shirts rack"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className="border p-3 sm:p-4"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--badge-ink)' }}>
                    Flagship
                  </p>
                  <p className="font-heading mt-0.5 text-base sm:text-lg font-bold uppercase">
                    WTP Mall
                  </p>
                  <p className="mt-0.5 text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    Shop S14 · Dubai Bazar
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
              {story.eyebrow}
            </p>
            <h2 className="font-heading mt-2 text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.03em] leading-[1.04]">
              {story.headline}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {story.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div
              className="mt-6 grid gap-4 border-y py-5 sm:grid-cols-3"
              style={{ borderColor: 'var(--border)' }}
            >
              {story.highlights.map((h) => (
                <div key={h.title}>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--badge-ink)' }} />
                    {h.title}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                <p className="flex items-start gap-1.5 font-semibold" style={{ color: 'var(--ink)' }}>
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{brand.brand.address}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{brand.brand.hours}</span>
                </p>
              </div>

              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp Store
              </a>
            </div>
          </div>
        </div>

        {/* Infinite Auto-Playing 3D Perspective Testimonials Carousel (Pauses Only on Hover) */}
        {brand.reviews && revCount > 0 && (
          <div className="mt-16 overflow-hidden border-t pt-12" style={{ borderColor: 'var(--border)' }}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
                  {brand.reviews.eyebrow}
                </p>
                <h3 className="font-heading mt-1 text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em]">
                  {brand.reviews.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveRev((i) => (i - 1 + revCount) % revCount)}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center border transition-opacity hover:opacity-75"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRev((i) => (i + 1) % revCount)}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center border transition-opacity hover:opacity-75"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <motion.div
              onMouseEnter={() => setRevPaused(true)}
              onMouseLeave={() => setRevPaused(false)}
              onPanEnd={(_, info) => {
                if (info.offset.x < -40) setActiveRev((i) => (i + 1) % revCount)
                else if (info.offset.x > 40) setActiveRev((i) => (i - 1 + revCount) % revCount)
              }}
              className="relative mt-10 flex h-[280px] sm:h-[270px] items-center justify-center touch-pan-y"
              style={{ perspective: '1200px' }}
            >
              {reviewItems.map((rev, idx) => {
                let offset = idx - activeRev
                if (offset > revCount / 2) offset -= revCount
                if (offset < -revCount / 2) offset += revCount
                const abs = Math.abs(offset)
                const isCenter = offset === 0

                if (abs > 2) return null

                return (
                  <motion.article
                    key={rev.id}
                    onClick={() => setActiveRev(idx)}
                    animate={{
                      x: offset * 285,
                      scale: isCenter ? 1 : abs === 1 ? 0.86 : 0.72,
                      rotateY: offset * -22,
                      opacity: isCenter ? 1 : abs === 1 ? 0.62 : 0.25,
                      zIndex: 20 - abs * 5,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                    style={{
                      transformStyle: 'preserve-3d',
                      borderColor: isCenter ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor: 'var(--surface)',
                    }}
                    className="absolute flex h-[240px] w-[300px] sm:w-[400px] cursor-pointer select-none flex-col justify-between border p-6 shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5 text-[#B8863B]">
                          {Array.from({ length: rev.rating }).map((_, s) => (
                            <Star key={s} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.14em] opacity-65">
                          {rev.verifiedLabel}
                        </span>
                      </div>
                      <p className="mt-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>

                    <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                      <p className="text-xs font-bold uppercase tracking-wider">{rev.name}</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {rev.city} · {rev.item}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  )
}
