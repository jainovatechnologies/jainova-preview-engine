'use client'

import React, { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

interface PehnavaHeroProps {
  onOpenBag: () => void
}

export function PehnavaHero({ onOpenBag: _onOpenBag }: PehnavaHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  // Pause center video cleanly when scrolled past so GPU stays 100% flicker-free
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.15 }
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="relative h-[92svh] min-h-[560px] w-full overflow-hidden bg-[#140E11]">
      {/* Clean Visual-First 3-Column Runway Triptych — Zero scroll transforms, Zero flicker */}
      <div className="grid h-full w-full grid-cols-1 md:grid-cols-3">
        {/* Left Panel — Pearl Mules */}
        <div className="relative hidden h-full overflow-hidden border-r border-white/10 md:block">
          <img
            src="/images/pehnava/pearl-mules.jpg"
            alt="Handcrafted ivory pearl mules by Pehnava Jaipur"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Center Panel — Live Jutti Wall Video */}
        <div className="relative h-full overflow-hidden md:border-r md:border-white/10">
          <video
            ref={videoRef}
            src="/videos/pehnava/jutti-wall.mp4"
            poster="/videos/pehnava/jutti-wall.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Right Panel — Bridal Dabka Juttis */}
        <div className="relative hidden h-full overflow-hidden md:block">
          <img
            src="/images/pehnava/bridal-juttis.jpg"
            alt="Velvet dabka and zari handcrafted juttis by Pehnava Jaipur"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Soft top & bottom scrim only so overlay header & bottom CTA stay crisp */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{ background: 'linear-gradient(180deg, rgba(20,14,17,0.65) 0%, transparent 100%)' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{ background: 'linear-gradient(0deg, rgba(20,14,17,0.72) 0%, transparent 100%)' }}
      />

      {/* Minimal Luxury Bottom Action Pill — Zero Text Wall */}
      <div className="absolute inset-x-0 bottom-7 z-10 flex items-center justify-center gap-3 px-4">
        <a
          href="#shop"
          className="group inline-flex items-center gap-2 rounded-full bg-[#D81B60] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-transform hover:scale-[1.03]"
        >
          Shop Collection
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a
          href="#shop"
          aria-label="Scroll down"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#140E11]/70 text-white transition-colors hover:border-[#F9A8D4]"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
