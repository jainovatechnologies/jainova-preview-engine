'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ArrowRight, MessageCircle } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { GoldShimmerCanvas } from './gold-shimmer-canvas'
import { MagneticButton } from './magnetic-button'
import { buildWhatsAppUrl } from '@/lib/utils'

interface NyrahHeroProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahHero({ brand, brandQuery }: NyrahHeroProps) {
  const rootRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nyrah-hero-bg',
        { scale: 1.1 },
        { scale: 1, duration: 2.2, ease: 'power3.out' }
      )
      gsap.from('.nyrah-hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        delay: 0.15,
        ease: 'power4.out',
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const whatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like to explore your 18K Saudi & 22K collections and today's Dubai gold rates.`
  )

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#061F22] text-[#FAF9F6]"
    >
      {/* Full-Bleed 100vh Studio Fine-Jewellery Photography */}
      <div className="absolute inset-0">
        <img
          src={brand.hero.image}
          alt={brand.hero.imageAlt}
          className="nyrah-hero-bg h-full w-full object-cover object-center"
        />
        {/* Deep Emerald-Obsidian Luxury Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,31,34,0.68) 0%, rgba(6,31,34,0.34) 42%, rgba(6,31,34,0.88) 100%)',
          }}
        />
        <GoldShimmerCanvas />
      </div>

      {/* Top Spacer for Fixed Maison Header */}
      <div className="h-24 shrink-0" />

      {/* Center / Lower-Third Monumental Editorial Typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-6 py-12 text-center">
        <p className="nyrah-hero-reveal text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.34em] text-[#E6C98B]">
          AL ATTAR MALL · AL KARAMA, DUBAI · 5.0 ★ (185 REVIEWS)
        </p>

        <h1 className="nyrah-hero-reveal font-heading mt-6 text-4xl font-medium leading-[1.08] tracking-[0.06em] sm:text-6xl lg:text-[4.85rem]">
          LIGHTWEIGHT LUXURY.
          <span className="mt-1 block font-normal text-[#E6C98B]">PURE DUBAI GOLD.</span>
        </h1>

        <p className="nyrah-hero-reveal mt-6 max-w-xl text-sm font-light leading-relaxed text-white/80 sm:text-base">
          18K Saudi necklaces from AED 475, feather-light 0.48g rings, clover charm bracelets &amp;
          certified 22K bridal craftsmanship — 0% making charges on selected collections.
        </p>

        <div className="nyrah-hero-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <Link
              href={appendQs('/shop')}
              className="inline-flex items-center gap-3 bg-[#C8A45D] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#061F22] transition-opacity hover:opacity-90"
            >
              Explore The Maison
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MagneticButton>

          <MagneticButton>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-white/35 bg-white/5 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-xs transition-colors hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-[#E6C98B]" />
              WhatsApp Concierge
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Whisper-Thin Live Dubai Gold Rate Strip Anchored at Bottom Edge */}
      <div className="relative z-10 border-t border-white/15 bg-[#061F22]/75 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto no-scrollbar whitespace-nowrap text-[10px] sm:text-[11px] tracking-[0.14em]">
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="inline-flex shrink-0 items-center gap-2 font-bold uppercase text-[#E6C98B]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Dubai Live Gold
            </span>
            {(brand.brand.goldRates ?? []).map((g) => (
              <span key={g.label} className="inline-flex shrink-0 items-center gap-1.5 text-white/75">
                <span>{g.label}</span>
                <strong className="font-semibold text-white">{g.rate}</strong>
              </span>
            ))}
          </div>

          <span className="hidden md:inline shrink-0 text-[10px] uppercase tracking-[0.22em] text-white/70">
            Tabby Pay-in-4 · Next-Day Insured UAE Delivery
          </span>
        </div>
      </div>
    </section>
  )
}
