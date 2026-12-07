'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, ArrowUpRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { formatPrice } from '@/lib/utils'

interface VvReelsLookbookProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvReelsLookbook({ brand, brandQuery }: VvReelsLookbookProps) {
  const lookbook = brand.lookbook
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const slides = lookbook?.slides ?? []
  const count = slides.length
  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  useEffect(() => {
    if (count <= 1 || isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % count)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [count, isPaused])

  if (!lookbook || count === 0) return null

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count)
  const next = () => setActiveIndex((i) => (i + 1) % count)

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  return (
    <section
      id="reels"
      className="overflow-hidden border-y py-14 sm:py-20"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-elevated)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
              {lookbook.eyebrow}
            </p>
            <h2 className="font-heading mt-1.5 text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.03em]">
              {lookbook.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous look"
              className="flex h-10 w-10 items-center justify-center border transition-opacity hover:opacity-75"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next look"
              className="flex h-10 w-10 items-center justify-center border transition-opacity hover:opacity-75"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auto-Playing 3D Coverflow Stage — Pauses on Hover, Touch-Swipe Enabled on Mobile */}
        <motion.div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPanEnd={(_, info) => {
            if (info.offset.x < -40) next()
            else if (info.offset.x > 40) prev()
          }}
          className="relative mt-10 flex h-[430px] sm:h-[500px] items-center justify-center touch-pan-y"
          style={{ perspective: '1200px' }}
        >
          {slides.map((slide, idx) => {
            const offset = getOffset(idx)
            const abs = Math.abs(offset)
            const isCenter = offset === 0
            if (abs > 2) return null

            return (
              <motion.div
                key={slide.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  x: offset * 215,
                  scale: isCenter ? 1 : abs === 1 ? 0.84 : 0.68,
                  rotateY: offset * -22,
                  opacity: isCenter ? 1 : abs === 1 ? 0.68 : 0.3,
                  zIndex: 20 - abs * 5,
                }}
                transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="absolute w-[265px] sm:w-[325px] cursor-pointer select-none"
              >
                <div
                  className="relative aspect-[3/4] overflow-hidden border shadow-2xl"
                  style={{
                    borderColor: isCenter ? 'var(--ink)' : 'var(--border-strong)',
                    backgroundColor: '#111114',
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(9,9,11,0.22) 0%, rgba(9,9,11,0.18) 45%, rgba(9,9,11,0.92) 100%)',
                    }}
                  />

                  <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-black/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                      <Play className="h-2.5 w-2.5 fill-current" />
                      {slide.tag}
                    </span>
                    <span className="text-[10px] font-semibold text-white/75">
                      0{idx + 1}/0{count}
                    </span>
                  </div>

                  <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                    <h3 className="font-heading text-lg sm:text-xl font-bold uppercase tracking-[-0.01em] leading-tight">
                      {slide.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-white/80 line-clamp-2">{slide.subtitle}</p>

                    {isCenter && (
                      <div className="mt-3.5 flex flex-col gap-2">
                        <Link
                          href={`/product/${slide.productSlug}${qs}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-full items-center justify-between bg-white px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]"
                        >
                          <span>Shop This Look · {formatPrice(slide.productPrice, 'INR')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {slide.reelUrl && (
                          <a
                            href={slide.reelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex w-full items-center justify-center gap-1.5 border border-white/35 bg-black/50 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs hover:bg-black/70"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            Watch on Instagram
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
