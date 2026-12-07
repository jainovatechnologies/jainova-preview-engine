'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Sparkles, ArrowUpRight, MessageCircle } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl, formatPrice } from '@/lib/utils'

interface Lookbook3DCarouselProps {
  brand: BrandConfig
  brandQuery?: string | null
  onOpenIgDemo?: () => void
}

export function Lookbook3DCarousel({
  brand,
  brandQuery,
  onOpenIgDemo,
}: Lookbook3DCarouselProps) {
  const lookbook = brand.lookbook
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const slides = lookbook?.slides ?? []
  const count = slides.length

  useEffect(() => {
    if (count <= 1 || isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % count)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [count, isPaused])

  if (!lookbook || count === 0) return null

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count)
  const next = () => setActiveIndex((i) => (i + 1) % count)

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    return diff
  }

  const currentSlide = slides[activeIndex]

  return (
    <section
      id="lookbook"
      className="overflow-hidden border-t py-16 sm:py-24"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-elevated)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--badge-ink)' }}
            >
              {lookbook.eyebrow}
            </p>
            <h2 className="font-heading mt-2 text-3xl sm:text-5xl" style={{ color: 'var(--ink)' }}>
              {lookbook.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm" style={{ color: 'var(--ink-muted)' }}>
              {lookbook.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous look"
              className="flex h-11 w-11 items-center justify-center border transition-opacity hover:opacity-75"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next look"
              className="flex h-11 w-11 items-center justify-center border transition-opacity hover:opacity-75"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Coverflow Stage — Infinite Autoplay, Pauses on Hover */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative mt-12 flex h-[470px] sm:h-[530px] items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          {slides.map((slide, idx) => {
            const offset = getRelativeOffset(idx)
            const absOffset = Math.abs(offset)
            const isCenter = offset === 0

            if (absOffset > 2) return null

            return (
              <motion.div
                key={slide.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  x: offset * 235,
                  scale: isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68,
                  rotateY: offset * -24,
                  opacity: isCenter ? 1 : absOffset === 1 ? 0.72 : 0.35,
                  zIndex: 20 - absOffset * 5,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 26,
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="absolute w-[280px] sm:w-[340px] cursor-pointer select-none"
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
                    className="h-full w-full object-cover object-center"
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.25) 48%, rgba(9,9,11,0.18) 100%)',
                    }}
                  />

                  {/* Top Reel Tag */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    {slide.reelUrl ? (
                      <a
                        href={slide.reelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 bg-black/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition-opacity hover:opacity-85"
                      >
                        <Play className="h-2.5 w-2.5 fill-current" />
                        {slide.tag}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 bg-black/75 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                        <Play className="h-2.5 w-2.5 fill-current" />
                        {slide.tag}
                      </span>
                    )}
                    <span className="text-[10px] font-semibold text-white/80">
                      0{idx + 1} / 0{count}
                    </span>
                  </div>

                  {/* Bottom Look Details */}
                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {slide.viewsLabel}
                    </p>
                    <h3 className="font-heading mt-1 text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-tight">
                      {slide.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/80 line-clamp-2">{slide.subtitle}</p>

                    {isCenter && (
                      <div className="mt-4 flex flex-col gap-2">
                        <Link
                          href={`/product/${slide.productSlug}${qs}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-full items-center justify-between bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] transition-opacity hover:opacity-90"
                        >
                          <span>
                            {brand.mode === 'jewellery' ? 'Shop Piece' : 'Shop This Look'} ·{' '}
                            {formatPrice(slide.productPrice, brand.brand.currency)}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {brand.mode === 'jewellery' ? (
                          <a
                            href={buildWhatsAppUrl(
                              brand.brand.whatsappDigits,
                              `Hi ${brand.brand.name} 👋 I'd like to inquire about ${slide.productName} (${formatPrice(slide.productPrice, brand.brand.currency)}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex w-full items-center justify-center gap-1.5 border border-white/35 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs hover:bg-black/70"
                          >
                            <MessageCircle className="h-3 w-3" />
                            Inquire on WhatsApp
                          </a>
                        ) : (
                          slide.reelUrl && (
                            <a
                              href={slide.reelUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex w-full items-center justify-center gap-1.5 border border-white/35 bg-black/45 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs hover:bg-black/65"
                            >
                              <Play className="h-3 w-3 fill-current" />
                              {slide.reelUrl.includes('youtube.com')
                                ? 'Watch Boutique Video'
                                : 'Watch Reel on Instagram'}
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Interactive Controls + IG Auto-DM Pitch */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View look ${idx + 1}`}
                className="h-1.5 transition-all"
                style={{
                  width: idx === activeIndex ? '28px' : '10px',
                  backgroundColor: idx === activeIndex ? 'var(--ink)' : 'var(--border-strong)',
                }}
              />
            ))}
            <span className="ml-2 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Featured: <strong style={{ color: 'var(--ink)' }}>{currentSlide.productName}</strong>
            </span>
          </div>

          {brand.igCommentDm?.enabled && onOpenIgDemo && (
            <button
              type="button"
              onClick={onOpenIgDemo}
              className="inline-flex items-center gap-2 border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-85"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--badge-ink)' }} />
              Preview IG &ldquo;Price?&rdquo; Comment-to-DM Automation
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
