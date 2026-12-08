'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Instagram, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { CLASA_INFO, CLASA_REELS, type ClasaReel } from '../clasa-data'

function ReelCard({
  reel,
  isActive,
  onActivate,
}: {
  reel: ClasaReel
  isActive: boolean
  onActivate: () => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const cardRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Play ONLY when this reel is the active one AND visible in viewport -> 100% stutter-free!
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (isActive && inView) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [isActive, inView])

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <article
      ref={cardRef}
      onMouseEnter={onActivate}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-300"
      style={{
        borderColor: isActive ? 'var(--cc-gold)' : 'var(--cc-border)',
        backgroundColor: 'var(--cc-surface)',
      }}
    >
      <div
        onClick={onActivate}
        className="relative aspect-[9/15] w-full cursor-pointer overflow-hidden bg-[#141311]"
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

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#0F0E0D]/72 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F5EFE6] backdrop-blur-xs">
            {reel.tag}
          </span>
          <span className="rounded-full bg-[#0F0E0D]/72 px-2.5 py-1 text-[10px] font-semibold text-[#E8C68E] backdrop-blur-xs">
            {reel.views}
          </span>
        </div>

        {/* Center Play Indicator when paused */}
        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F0E0D]/70 text-white backdrop-blur-xs">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        )}

        {/* Bottom Gradient & Controls */}
        <div
          className="absolute inset-x-0 bottom-0 p-4 pt-14 text-[#F5EFE6]"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(15,14,13,0.88) 100%)',
          }}
        >
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-sm font-bold leading-snug">{reel.title}</h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#F5EFE6]/80">
                {reel.subtitle}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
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
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#D4A45A] hover:text-[#0F0E0D]"
              >
                {isActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors hover:bg-[#D4A45A] hover:text-[#0F0E0D]"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <a
        href={reel.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between px-4 py-3 text-[11px] font-bold transition-opacity hover:opacity-75"
        style={{ color: 'var(--cc-ink)' }}
      >
        <span className="inline-flex items-center gap-1.5">
          <Instagram className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
          Watch on {CLASA_INFO.instagramHandle}
        </span>
        <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
      </a>
    </article>
  )
}

export function ClasaReels() {
  const [activeId, setActiveId] = useState<string>(CLASA_REELS[0].id)

  return (
    <section
      id="reels"
      className="border-y py-20 sm:py-28"
      style={{
        borderColor: 'var(--cc-border)',
        backgroundColor: 'var(--cc-surface-alt)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--cc-gold)' }}
            >
              <Instagram className="h-3.5 w-3.5" />
              Live From {CLASA_INFO.instagramHandle}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Feel the courtyard
              <br />
              <span style={{ color: 'var(--cc-gold)' }}>before you even arrive.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="hidden text-xs sm:inline" style={{ color: 'var(--cc-ink-muted)' }}>
              Hover or tap any reel to play
            </span>
            <a
              href={CLASA_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
                color: 'var(--cc-ink)',
              }}
            >
              <Instagram className="h-4 w-4" style={{ color: 'var(--cc-gold)' }} />
              Follow {CLASA_INFO.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLASA_REELS.map((reel) => (
            <ReelCard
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
