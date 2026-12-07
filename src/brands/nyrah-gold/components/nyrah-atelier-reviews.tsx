'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Clock, Star, ShieldCheck, MessageCircle, Gift, RefreshCw, Truck } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface NyrahAtelierReviewsProps {
  brand: BrandConfig
}

export function NyrahAtelierReviews({ brand }: NyrahAtelierReviewsProps) {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nyrah-reveal-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const visitUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like directions / appointment details for Shop No. 62, Al Attar Shopping Mall, Al Karama.`
  )

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Asymmetric Al Karama Flagship Split */}
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Dual Showroom Photography */}
        <div className="nyrah-reveal-card lg:col-span-6">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[3/4] overflow-hidden border border-[#C8A45D]/50">
              <img
                src="/images/nyrah-gold/showroom-exterior.jpg"
                alt="Nyrah Gold and Diamonds Shop 62 Al Attar Shopping Mall Al Karama Dubai"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="aspect-[3/4] overflow-hidden border border-[#C8A45D]/50">
                <img
                  src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=90"
                  alt="Nyrah Gold 22K and 18K Dubai craftsmanship"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="border border-[#C8A45D]/60 p-4 text-[#FAF9F6]"
                style={{ backgroundColor: '#0D5C63' }}
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E6C98B]">
                  DUBAI FLAGSHIP
                </p>
                <p className="font-heading mt-1 text-base">Shop No. 62</p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Al Attar Shopping Mall, Al Karama
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Signature Nyrah Perks & Showroom Details */}
        <div className="nyrah-reveal-card lg:col-span-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8A6925]">
            AL KARAMA SHOWROOM · DUBAI, UAE
          </p>
          <h2 className="font-heading mt-3 text-3xl sm:text-5xl leading-[1.1]">
            The Nyrah Gold Experience
          </h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-muted)' }}>
            Rated a flawless <strong style={{ color: 'var(--ink)' }}>5.0★ across 185 verified Google Reviews</strong>,
            Nyrah Gold &amp; Diamonds pairs transparent Dubai live rates with feather-light 18K
            Saudi designs and warm, non-pushy showroom service.
          </p>

          {/* 4 Signature Perks */}
          <div
            className="mt-8 grid gap-4 border-y py-6 sm:grid-cols-2"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">0% Making Charges</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Zero making charges on selected 18K–24K collections.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Buy &amp; Exchange Gold</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Instant valuation &amp; top exchange value for used gold.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Free NYRAH 25ml Perfume</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Complimentary Eau de Parfum or branded keepsake gift.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Next-Day UAE Delivery</p>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Insured next-day courier across all 7 UAE Emirates.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <p className="flex items-center gap-2 font-semibold" style={{ color: 'var(--ink)' }}>
                <MapPin className="h-3.5 w-3.5 text-[#0D5C63]" />
                {brand.brand.address}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#0D5C63]" />
                {brand.brand.hours}
              </p>
            </div>

            <a
              href={visitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#0D5C63] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4 text-[#E6C98B]" />
              Visit / Message Us
            </a>
          </div>
        </div>
      </div>

      {/* Verified 5.0★ Real Google Reviews Grid */}
      {brand.reviews && (
        <div className="mt-20 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8A6925]">
                {brand.reviews.eyebrow}
              </p>
              <h3 className="font-heading mt-2 text-3xl sm:text-4xl">
                {brand.reviews.title}
              </h3>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0D5C63]">
              <Star className="h-3.5 w-3.5 fill-[#C8A45D] text-[#C8A45D]" />
              5.0 / 5.0 · 185 Verified Reviews
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {brand.reviews.items.map((rev) => (
              <article
                key={rev.id}
                className="nyrah-reveal-card flex flex-col justify-between border p-6 transition-colors hover:border-[#C8A45D]"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-[#C8A45D]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-65">
                      {rev.verifiedLabel}
                    </span>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
                  <p className="text-xs font-bold">{rev.name}</p>
                  <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {rev.item}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
