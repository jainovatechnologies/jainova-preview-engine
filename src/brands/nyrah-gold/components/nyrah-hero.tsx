'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ArrowRight, MessageCircle, Star, Sparkles } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { GoldShimmerCanvas } from './gold-shimmer-canvas'
import { MagneticButton } from './magnetic-button'
import { buildWhatsAppUrl, formatPrice } from '@/lib/utils'

interface NyrahHeroProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahHero({ brand, brandQuery }: NyrahHeroProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const archRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nyrah-hero-line', {
        yPercent: 105,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power4.out',
        clearProps: 'transform',
      })

      gsap.from('.nyrah-hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.35,
        ease: 'power3.out',
      })

      if (archRef.current) {
        gsap.fromTo(
          archRef.current,
          { clipPath: 'inset(100% 0% 0% 0% round 220px 220px 0px 0px)', scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 220px 220px 0px 0px)',
            scale: 1,
            duration: 1.25,
            delay: 0.15,
            ease: 'power4.out',
          }
        )
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const featuredPendant = brand.catalog.items[0]
  const whatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like to explore your 18K Saudi & 22K collections and today's Dubai gold rates.`
  )

  return (
    <section
      ref={rootRef}
      className="relative grid min-h-[88vh] overflow-hidden border-b lg:grid-cols-12"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Left: Warm White Marble Editorial Canvas + Subtle Gold Shimmer Canvas */}
      <div className="relative flex flex-col justify-between px-6 py-12 sm:px-10 lg:col-span-7 lg:px-14 lg:py-16">
        <GoldShimmerCanvas />

        <div className="relative z-10 my-auto max-w-2xl">
          {/* Verified Google Rating Hallmark Pill */}
          <div
            className="nyrah-hero-fade inline-flex items-center gap-2 border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{
              borderColor: '#C8A45D',
              backgroundColor: 'var(--badge-bg)',
              color: 'var(--badge-ink)',
            }}
          >
            <Star className="h-3 w-3 fill-[#C8A45D] text-[#C8A45D]" />
            5.0 ★ (185 Google Reviews · Al Karama, Dubai)
          </div>

          {/* Kinetic Split-Line Serif Display Headline */}
          <h1 className="font-heading mt-7 text-4xl leading-[1.06] tracking-[0.02em] sm:text-6xl xl:text-[4.35rem]">
            <span className="block overflow-hidden">
              <span className="nyrah-hero-line block">LIGHTWEIGHT</span>
            </span>
            <span className="block overflow-hidden">
              <span className="nyrah-hero-line block" style={{ color: '#0D5C63' }}>
                18K SAUDI &amp; 22K
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="nyrah-hero-line block font-normal text-[#C8A45D]">
                DUBAI GOLD.
              </span>
            </span>
          </h1>

          <p
            className="nyrah-hero-fade mt-6 max-w-lg text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--ink-muted)' }}
          >
            Feather-light 18K necklaces from <strong style={{ color: 'var(--ink)' }}>AED 475</strong>,
            dainty <strong style={{ color: 'var(--ink)' }}>0.48g</strong> stackable rings, clover
            charm bracelets, and certified 22K bridal suites — curated at Shop No. 62, Al Attar
            Shopping Mall, Al Karama.
          </p>

          {/* Magnetic Luxury CTAs */}
          <div className="nyrah-hero-fade mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                href={appendQs('/shop')}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#0D5C63', color: '#FAF9F6' }}
              >
                Explore Collections
                <ArrowRight className="h-4 w-4 text-[#E6C98B]" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:opacity-80"
                style={{
                  borderColor: '#C8A45D',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <MessageCircle className="h-4 w-4 text-[#0D5C63]" />
                WhatsApp Concierge
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Architectural Metrics Bar */}
        <div
          className="nyrah-hero-fade relative z-10 mt-12 grid grid-cols-3 gap-5 border-t pt-6"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <p className="font-heading text-xl sm:text-2xl font-semibold">0% MC</p>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Selected 18K–24K Sets
            </p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-semibold">Tabby 4×</p>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              0% Interest Split Pay
            </p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-semibold">Next-Day</p>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Insured UAE Delivery
            </p>
          </div>
        </div>
      </div>

      {/* Right: Deep Peacock Teal Architectural Panel + Arabian Arch Clip-Path Reveal */}
      <div
        className="relative flex items-center justify-center overflow-hidden px-8 py-14 lg:col-span-5 lg:px-12"
        style={{ backgroundColor: '#0D5C63' }}
      >
        {/* Hairline 0.75px Champagne-Gold Orbital Contours (Sova / Nida Tabba inspired) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 500 620"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          fill="none"
        >
          <ellipse cx="250" cy="310" rx="220" ry="285" stroke="#C8A45D" strokeWidth="0.75" />
          <ellipse
            cx="250"
            cy="310"
            rx="175"
            ry="240"
            stroke="#C8A45D"
            strokeWidth="0.6"
            strokeDasharray="4 6"
          />
          <line x1="250" y1="15" x2="250" y2="605" stroke="#C8A45D" strokeWidth="0.5" opacity="0.4" />
        </svg>

        {/* Arched Macro Jewellery Frame */}
        <div className="relative z-10 w-full max-w-[360px]">
          <div
            ref={archRef}
            className="relative aspect-[3/4] w-full overflow-hidden border border-[#C8A45D]/70 bg-[#083E43] shadow-2xl"
            style={{ borderRadius: '220px 220px 4px 4px' }}
          >
            <img
              src="/images/nyrah-gold/gold-bangles-display.jpg"
              alt="Nyrah Gold 18K and 22K bangles showroom showcase"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 p-5 text-white"
              style={{
                background:
                  'linear-gradient(to top, rgba(8,36,39,0.92) 0%, rgba(8,36,39,0.25) 60%, transparent 100%)',
              }}
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#E6C98B]">
                AL ATTAR MALL · SHOP 62
              </p>
              <p className="font-heading mt-1 text-lg tracking-wider">
                Certified Dubai Gold
              </p>
            </div>
          </div>

          {/* Floating Mini-Lookbook Feature Card (Nida Tabba inspired) */}
          {featuredPendant && (
            <Link
              href={appendQs(`/product/${featuredPendant.slug}`)}
              className="nyrah-hero-fade group absolute -bottom-5 -left-4 sm:-left-10 flex items-center gap-3 border border-[#C8A45D]/60 bg-[#FAF9F6] p-2.5 pr-4 text-[#111315] shadow-xl transition-transform hover:-translate-y-1"
            >
              <img
                src={featuredPendant.image}
                alt={featuredPendant.name}
                className="h-14 w-14 object-cover"
              />
              <div>
                <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#0D5C63]">
                  <Sparkles className="h-2.5 w-2.5" />
                  18K Saudi · {featuredPendant.weightGrams}
                </p>
                <p className="mt-0.5 text-xs font-bold leading-snug group-hover:underline">
                  Dainty Pendant Necklace
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-[#8A6925]">
                  {formatPrice(featuredPendant.price, 'AED')} · Tabby 4×
                </p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
