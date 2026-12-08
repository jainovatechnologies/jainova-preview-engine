'use client'

import React, { useState } from 'react'
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Instagram,
  MapPin,
  Music2,
  Phone,
  Quote,
  Star,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { CLASA_GALLERY, CLASA_INFO, CLASA_REVIEWS } from '../clasa-data'

interface ClasaVibeReviewsProps {
  onOpenReserve: (tab?: 'table' | 'order') => void
}

export function ClasaVibeReviews({ onOpenReserve }: ClasaVibeReviewsProps) {
  const [marqueePaused, setMarqueePaused] = useState(false)

  const eventWaUrl = buildWhatsAppUrl(
    CLASA_INFO.phoneRaw,
    'Hi Clasa Cafe! I would love to inquire about hosting a private gathering / community event at your Nirman Nagar courtyard.'
  )

  return (
    <>
      {/* 1. Courtyard Gallery & Community Gatherings */}
      <section
        id="nights"
        className="py-20 sm:py-28"
        style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--cc-gold)' }}
              >
                <Music2 className="h-3.5 w-3.5" />
                The Space &amp; Community
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
                Built for slow tables,
                <br />
                <span style={{ color: 'var(--cc-gold)' }}>open mics &amp; birthdays.</span>
              </h2>
            </div>

            <a
              href={CLASA_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80 md:self-auto"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <Instagram className="h-4 w-4" style={{ color: 'var(--cc-gold)' }} />
              Follow {CLASA_INFO.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Equal-Height Edge-to-Edge Architectural Bento */}
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            {CLASA_GALLERY.map((item) => (
              <div
                key={item.src}
                className={`group relative h-[240px] overflow-hidden rounded-3xl border bg-[#141311] sm:h-[300px] md:h-[350px] ${item.span}`}
                style={{ borderColor: 'var(--cc-border)' }}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(15,14,13,0.86) 100%)',
                  }}
                >
                  <p className="text-xs font-semibold text-[#F5EFE6] sm:text-sm">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Private Courtyard & Community Events Banner */}
          <div
            className="mt-8 grid items-center gap-6 rounded-[2rem] border p-6 sm:p-10 lg:grid-cols-12"
            style={{
              borderColor: 'var(--cc-border-strong)',
              backgroundColor: 'var(--cc-surface)',
            }}
          >
            <div className="lg:col-span-8">
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: 'var(--cc-gold)' }}
              >
                <Calendar className="h-3.5 w-3.5" />
                Host at Clasa Courtyard
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Acoustic nights, rider meetups, workshops &amp; intimate celebrations.
              </h3>
              <p className="mt-2.5 max-w-2xl text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--cc-ink-muted)' }}>
                From community workshops and biker meetups to candlelit birthday tables under our
                fairy-lit canopy — reserve a dedicated section for 10 to 40 guests with custom curated
                coffee, chai, pasta &amp; bites platters.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col">
              <a
                href={eventWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--cc-cta-bg)',
                  color: 'var(--cc-cta-fg)',
                }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                Inquire for Private Event
              </a>
              <button
                type="button"
                onClick={() => onOpenReserve('table')}
                className="inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-xs font-bold transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--cc-border-strong)' }}
              >
                Reserve Regular Table
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Modern Editorial Google Reviews — Rating Summary + Smooth Hover-Pause Marquee */}
      <section
        id="reviews"
        className="overflow-hidden border-y py-20 sm:py-28"
        style={{
          borderColor: 'var(--cc-border)',
          backgroundColor: 'var(--cc-surface-alt)',
          color: 'var(--cc-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--cc-gold)' }}
              >
                <Star className="h-3.5 w-3.5 fill-[#D4A45A] text-[#D4A45A]" />
                Verified Google Reviews
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
                Loved by Jaipur’s
                <br />
                <span style={{ color: 'var(--cc-gold)' }}>coffee &amp; courtyard regulars.</span>
              </h2>
            </div>

            {/* Modern Google Rating Bento Summary */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5 sm:p-6 lg:col-span-5"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {CLASA_INFO.rating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-sm text-[#D4A45A]">★★★★★</div>
                  <p className="mt-0.5 text-xs font-semibold">
                    {CLASA_INFO.reviewCount} Google Reviews
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                    80 five-star ratings · Zomato {CLASA_INFO.zomatoRating}★
                  </p>
                </div>
              </div>
              <a
                href={CLASA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--cc-border-strong)',
                  backgroundColor: 'var(--cc-bg)',
                }}
              >
                All Reviews
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Modern Smooth Infinite Marquee Track (pauses cleanly on hover) */}
        <div
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
          className="relative mt-12 overflow-hidden"
        >
          <div
            className="animate-marquee gap-5 px-4 sm:px-8"
            style={{
              animation: 'marquee-scroll 32s linear infinite',
              animationPlayState: marqueePaused ? 'paused' : 'running',
            }}
          >
            {[...CLASA_REVIEWS, ...CLASA_REVIEWS].map((rev, idx) => {
              const initials = rev.author
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()
              return (
                <article
                  key={`${rev.id}-${idx}`}
                  className="flex w-[310px] shrink-0 flex-col justify-between rounded-[1.75rem] border p-6 transition-transform duration-300 hover:-translate-y-1 sm:w-[390px] sm:p-7"
                  style={{
                    borderColor: 'var(--cc-border)',
                    backgroundColor: 'var(--cc-surface)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--cc-gold-soft)',
                          color: 'var(--cc-gold)',
                        }}
                      >
                        {rev.highlight}
                      </span>
                      <Quote className="h-4 w-4 opacity-25" />
                    </div>

                    <p className="mt-5 text-sm font-medium leading-relaxed">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>

                  <div
                    className="mt-6 flex items-center justify-between border-t pt-4"
                    style={{ borderColor: 'var(--cc-border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--cc-gold-soft)',
                          color: 'var(--cc-gold)',
                        }}
                      >
                        {initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold">{rev.author}</p>
                        <p className="text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                          {rev.badge}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#D4A45A]">★★★★★</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Visit Us — Plot 742, Ajmer Rd, Nirman Nagar */}
      <section
        id="visit"
        className="py-20 sm:py-28"
        style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--cc-gold)' }}
            >
              Visit Clasa Courtyard
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Drop in for coffee,
              <br />
              <span style={{ color: 'var(--cc-gold)' }}>stay for the lights.</span>
            </h2>

            <div className="mt-8 space-y-4 text-sm" style={{ color: 'var(--cc-ink-muted)' }}>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--cc-ink)' }}>
                    Address
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">{CLASA_INFO.addressFull}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--cc-ink)' }}>
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm">Monday – Sunday · {CLASA_INFO.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--cc-gold)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--cc-ink)' }}>
                    Reservations &amp; Direct Order
                  </p>
                  <a href={`tel:${CLASA_INFO.phoneRaw}`} className="mt-0.5 block text-xs hover:underline sm:text-sm">
                    {CLASA_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CLASA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--cc-cta-bg)',
                  color: 'var(--cc-cta-fg)',
                }}
              >
                <MapPin className="h-4 w-4" />
                Get Directions on Google Maps
              </a>
              <a
                href={`tel:${CLASA_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-xs font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--cc-border-strong)',
                  backgroundColor: 'var(--cc-surface)',
                }}
              >
                <Phone className="h-4 w-4" />
                Call Cafe
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="overflow-hidden rounded-[2rem] border shadow-sm"
              style={{
                borderColor: 'var(--cc-border)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <img
                src="/images/clasa/night-sign.jpg"
                alt="Clasa Cafe illuminated evening courtyard sign at Nirman Nagar Jaipur"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t p-5 text-xs"
                style={{ borderColor: 'var(--cc-border)' }}
              >
                <div>
                  <p className="font-bold">Plot No. 742, Ajmer Rd</p>
                  <p style={{ color: 'var(--cc-ink-muted)' }}>Rani Sati Nagar · Nirman Nagar · Jaipur</p>
                </div>
                <a
                  href={CLASA_INFO.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border px-3.5 py-2 font-bold"
                  style={{
                    borderColor: 'var(--cc-border-strong)',
                    color: 'var(--cc-gold)',
                  }}
                >
                  Zomato {CLASA_INFO.zomatoRating}★
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
