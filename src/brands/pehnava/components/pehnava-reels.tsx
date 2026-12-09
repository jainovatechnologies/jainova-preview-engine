'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Instagram, Pause, Play, ShoppingBag } from 'lucide-react'
import { PEHNAVA_INFO, PEHNAVA_PRODUCTS, PEHNAVA_REELS, type PehnavaProduct, type PehnavaReel } from '../pehnava-data'

interface PehnavaReelsProps {
  onQuickShop: (product: PehnavaProduct) => void
}

function ShoppableReelCard({
  reel,
  isActive,
  onActivate,
  onQuickShop,
}: {
  reel: PehnavaReel
  isActive: boolean
  onActivate: () => void
  onQuickShop: (product: PehnavaProduct) => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const cardRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Play ONLY the single active reel in viewport -> butter-smooth zero stutter
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (isActive && inView) v.play().catch(() => {})
    else v.pause()
  }, [isActive, inView])

  const linkedProduct =
    PEHNAVA_PRODUCTS.find((p) => p.id === reel.linkedProductId) ?? PEHNAVA_PRODUCTS[0]

  return (
    <article
      ref={cardRef}
      onMouseEnter={onActivate}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-300"
      style={{
        borderColor: isActive ? 'var(--ph-pink)' : 'var(--ph-border)',
        backgroundColor: 'var(--ph-surface)',
      }}
    >
      <div
        onClick={onActivate}
        className="relative aspect-[9/15] w-full cursor-pointer overflow-hidden bg-[#1B1618]"
      >
        <video
          ref={videoRef}
          src={reel.videoSrc}
          poster={reel.posterSrc}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#1B1618]/78 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
            {reel.tag}
          </span>
          <a
            href={reel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#1B1618]/75 text-white backdrop-blur-xs hover:bg-[#D81B60]"
            aria-label={`Open ${reel.title} on Instagram`}
          >
            <Instagram className="h-3.5 w-3.5" />
          </a>
        </div>

        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B1618]/75 text-white backdrop-blur-xs">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        )}

        <div
          className="absolute inset-x-0 bottom-0 p-4 pt-14 text-white"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(27,22,24,0.92) 100%)',
          }}
        >
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-sm font-bold leading-snug">{reel.title}</h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/80">
                {reel.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                const v = videoRef.current
                if (!v) return
                if (v.paused) {
                  onActivate()
                  v.play().catch(() => {})
                } else {
                  v.pause()
                }
              }}
              aria-label={isActive ? `Pause ${reel.title}` : `Play ${reel.title}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#D81B60]"
            >
              {isActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Shoppable Reel Footer */}
      <button
        type="button"
        onClick={() => onQuickShop(linkedProduct)}
        className="flex items-center justify-between gap-2 px-4 py-3 text-left text-[11px] font-bold transition-opacity hover:opacity-80"
        style={{ color: 'var(--ph-ink)' }}
      >
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <ShoppingBag className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ph-pink)' }} />
          <span className="truncate">Shop · ₹{linkedProduct.price.toLocaleString('en-IN')}</span>
        </span>
        <span className="shrink-0" style={{ color: 'var(--ph-pink)' }}>
          + Bag
        </span>
      </button>
    </article>
  )
}

export function PehnavaReels({ onQuickShop }: PehnavaReelsProps) {
  const [activeId, setActiveId] = useState(PEHNAVA_REELS[0].id)

  return (
    <section
      id="reels"
      className="py-20 sm:py-28"
      style={{ backgroundColor: 'var(--ph-bg)', color: 'var(--ph-ink)' }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--ph-pink)' }}
            >
              <Instagram className="h-3.5 w-3.5" />
              Shoppable Store Reels · {PEHNAVA_INFO.instagramHandle}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Watch the craft,
              <br />
              <span style={{ color: 'var(--ph-pink)' }}>tap to add to bag.</span>
            </h2>
          </div>

          <a
            href={PEHNAVA_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80 md:self-auto"
            style={{
              borderColor: 'var(--ph-border-strong)',
              backgroundColor: 'var(--ph-surface)',
            }}
          >
            <Instagram className="h-4 w-4" style={{ color: 'var(--ph-pink)' }} />
            Follow {PEHNAVA_INFO.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PEHNAVA_REELS.map((reel) => (
            <ShoppableReelCard
              key={reel.id}
              reel={reel}
              isActive={activeId === reel.id}
              onActivate={() => setActiveId(reel.id)}
              onQuickShop={onQuickShop}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
