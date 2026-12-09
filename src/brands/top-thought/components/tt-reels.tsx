'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Instagram, Pause, Play } from 'lucide-react'
import { TT_INFO, TT_REELS, type TTReel } from '../tt-data'

function AgencyReelCard({
  reel,
  isActive,
  onActivate,
}: {
  reel: TTReel
  isActive: boolean
  onActivate: () => void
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

  // Decode & play ONLY the single active reel when in viewport -> 100% butter-smooth zero stutter
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (isActive && inView) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [isActive, inView])

  return (
    <article
      ref={cardRef}
      onMouseEnter={onActivate}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-300"
      style={{
        borderColor: isActive ? 'var(--tt-gold)' : 'var(--tt-border)',
        backgroundColor: 'var(--tt-surface)',
      }}
    >
      <div
        onClick={onActivate}
        className="relative aspect-[9/15] w-full cursor-pointer overflow-hidden bg-[#0F0F12]"
      >
        <video
          ref={videoRef}
          src={reel.videoSrc}
          poster={reel.posterSrc}
          muted
          loop
          playsInline
          preload={isActive ? 'auto' : 'metadata'}
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#0A0A0C]/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
            {reel.tag}
          </span>
          <span className="rounded-full bg-[#0A0A0C]/75 px-2.5 py-1 text-[10px] font-bold text-[#E0B454] backdrop-blur-xs">
            {reel.views}
          </span>
        </div>

        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A0A0C]/72 text-white backdrop-blur-xs">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        )}

        <div
          className="absolute inset-x-0 bottom-0 p-4 pt-14 text-white"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(10,10,12,0.9) 100%)',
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
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#E0B454] hover:text-[#0A0A0C]"
            >
              {isActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      <a
        href={reel.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between px-4 py-3 text-[11px] font-bold transition-opacity hover:opacity-75"
        style={{ color: 'var(--tt-ink)' }}
      >
        <span className="inline-flex items-center gap-1.5">
          <Instagram className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
          Watch on {TT_INFO.instagramHandle}
        </span>
        <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
      </a>
    </article>
  )
}

export function TTReels() {
  const [activeId, setActiveId] = useState<string>(TT_REELS[0].id)

  return (
    <section
      id="reels"
      className="border-y py-20 sm:py-28"
      style={{
        borderColor: 'var(--tt-border)',
        backgroundColor: 'var(--tt-surface-alt)',
        color: 'var(--tt-ink)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--tt-gold)' }}
            >
              <Instagram className="h-3.5 w-3.5" />
              Live Production Showreel · {TT_INFO.instagramHandle}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Content crafted to
              <br />
              <span style={{ color: 'var(--tt-gold)' }}>stop the scroll &amp; convert.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="hidden text-xs sm:inline" style={{ color: 'var(--tt-ink-muted)' }}>
              Hover or tap any reel to preview
            </span>
            <a
              href={TT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--tt-border-strong)',
                backgroundColor: 'var(--tt-surface)',
              }}
            >
              <Instagram className="h-4 w-4" style={{ color: 'var(--tt-gold)' }} />
              {TT_INFO.instagramHandle} ({TT_INFO.followers})
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TT_REELS.map((reel) => (
            <AgencyReelCard
              key={reel.id}
              reel={reel}
              isActive={activeId === reel.id}
              onActivate={() => setActiveId(reel.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
