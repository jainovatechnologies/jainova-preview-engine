'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Crown,
  MapPin,
  Phone,
  Quote,
  Star,
} from 'lucide-react'
import { PEHNAVA_INFO, PEHNAVA_REVIEWS, PEHNAVA_STORES } from '../pehnava-data'

export function PehnavaHeritageStores() {
  const [activeStoreId, setActiveStoreId] = useState(PEHNAVA_STORES[0].id)
  const [marqueePaused, setMarqueePaused] = useState(false)
  const activeStore = PEHNAVA_STORES.find((s) => s.id === activeStoreId) ?? PEHNAVA_STORES[0]

  return (
    <>
      {/* 1. Royal & Celebrity Visits Spotlight */}
      <section
        id="royal"
        className="border-y py-20 sm:py-28"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: 'var(--ph-surface-alt)',
          color: 'var(--ph-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--ph-gold)' }}
            >
              <Crown className="h-3.5 w-3.5" />
              Trusted by Jaipur’s Finest
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Moments of pride at
              <br />
              <span style={{ color: 'var(--ph-pink)' }}>Pehnava Jaipur.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Princess Diya Kumari Visit — Portrait 3:4 Split so Full Face & Pehnava Bag are 100% Visible */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="grid overflow-hidden rounded-[2rem] border shadow-sm sm:grid-cols-12"
              style={{
                borderColor: 'var(--ph-border)',
                backgroundColor: 'var(--ph-surface)',
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1B1618] sm:col-span-5 sm:aspect-auto sm:min-h-[300px]">
                <img
                  src="/images/pehnava/vip-diya.jpg"
                  alt="Princess Diya Kumari visiting Pehnava Pure Ethnicity Jaipur"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#1B1618]/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#FDE68A]">
                  Royal Visit
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-gold)' }}>
                  Jaipur Royal Family
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
                  Honoured by Princess Diya Kumari
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ph-ink-muted)' }}>
                  Deputy Chief Minister of Rajasthan &amp; member of the Jaipur Royal Family visited
                  our boutique, celebrating authentic Pink City footwear craftsmanship.
                </p>
              </div>
            </motion.article>

            {/* Gauri Spratt & Aamir Khan — Portrait 3:4 Split so Full Faces are 100% Visible */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="grid overflow-hidden rounded-[2rem] border shadow-sm sm:grid-cols-12"
              style={{
                borderColor: 'var(--ph-border)',
                backgroundColor: 'var(--ph-surface)',
              }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1B1618] sm:col-span-5 sm:aspect-auto sm:min-h-[300px]">
                <img
                  src="/images/pehnava/vip-gauri.jpg"
                  alt="Gauri Spratt visiting Pehnava Pure Ethnicity in Jaipur"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#1B1618]/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#F9A8D4]">
                  Special Guest
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-pink)' }}>
                  Johari Bazar #168
                </p>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
                  Loved by Gauri Spratt &amp; Aamir Khan
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ph-ink-muted)' }}>
                  A memorable store visit by Gauri Spratt exploring our handcrafted juttis — followed
                  by a warm video call with Aamir Khan admiring our Johari Bazar collection.
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 2. 4 Jaipur Boutiques Interactive Locator (Detail Card LEFT, 01-04 List RIGHT) */}
      <section
        id="stores"
        className="py-20 sm:py-28"
        style={{ backgroundColor: 'var(--ph-bg)', color: 'var(--ph-ink)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--ph-teal)' }}
              >
                <MapPin className="h-3.5 w-3.5" />
                4 Stores · 4 Stories · Same Warmth
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Visit Pehnava across
                <br />
                <span style={{ color: 'var(--ph-pink)' }}>Pink City, Jaipur.</span>
              </h2>
            </div>

            <a
              href={`tel:${PEHNAVA_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80 md:self-auto"
              style={{
                borderColor: 'var(--ph-border-strong)',
                backgroundColor: 'var(--ph-surface)',
              }}
            >
              <Phone className="h-4 w-4" style={{ color: 'var(--ph-pink)' }} />
              Store Desk: {PEHNAVA_INFO.phoneDisplay}
            </a>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Store Selector List (Top on mobile, RIGHT on desktop) */}
            <div className="order-1 divide-y lg:order-2 lg:col-span-5" style={{ borderColor: 'var(--ph-border)' }}>
              {PEHNAVA_STORES.map((st) => {
                const isSelected = st.id === activeStore.id
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStoreId(st.id)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-all"
                    style={{ borderColor: 'var(--ph-border)' }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="text-xs font-extrabold tracking-widest"
                        style={{ color: isSelected ? 'var(--ph-pink)' : 'var(--ph-ink-muted)' }}
                      >
                        {st.number}
                      </span>
                      <div>
                        <p
                          className="text-lg font-extrabold tracking-tight sm:text-xl"
                          style={{ color: isSelected ? 'var(--ph-ink)' : 'var(--ph-ink-muted)' }}
                        >
                          {st.name}
                        </p>
                        <p className="mt-0.5 text-xs" style={{ color: 'var(--ph-ink-muted)' }}>
                          {st.area}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform"
                      style={{
                        color: isSelected ? 'var(--ph-pink)' : 'var(--ph-ink-muted)',
                        transform: isSelected ? 'translateX(4px)' : 'translateX(0)',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            {/* Active Store Detail Card (Below on mobile, LEFT on desktop) */}
            <div
              className="order-2 overflow-hidden rounded-[2rem] border shadow-sm lg:order-1 lg:col-span-7"
              style={{
                borderColor: 'var(--ph-border-strong)',
                backgroundColor: 'var(--ph-surface)',
              }}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1B1618]">
                <img
                  key={activeStore.image}
                  src={activeStore.image}
                  alt={activeStore.name}
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 45%, rgba(27,22,24,0.85) 100%)',
                  }}
                />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                  <span className="rounded-full bg-[#D81B60] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Store {activeStore.number} of 04
                  </span>
                  <span className="text-xs font-semibold text-white/90">{activeStore.hours}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{activeStore.name}</h3>
                <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--ph-teal)' }}>
                  {activeStore.highlight}
                </p>

                <div className="mt-5 space-y-2.5 text-xs sm:text-sm" style={{ color: 'var(--ph-ink-muted)' }}>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                    <span>{activeStore.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                    <span>{activeStore.hours}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={activeStore.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
                  >
                    <MapPin className="h-4 w-4" />
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`tel:${PEHNAVA_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold"
                    style={{ borderColor: 'var(--ph-border-strong)' }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Infinite Customer Reviews Marquee (Pauses ONLY on Hover) */}
      <section
        id="reviews"
        className="overflow-hidden border-t py-20 sm:py-28"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: 'var(--ph-surface-alt)',
          color: 'var(--ph-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--ph-pink)' }}
              >
                <Star className="h-3.5 w-3.5 fill-[#D4A017] text-[#D4A017]" />
                Shopper Love · Jaipur &amp; Pan-India
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Worn on repeat,
                <br />
                <span style={{ color: 'var(--ph-pink)' }}>loved across India.</span>
              </h2>
            </div>

            <a
              href={PEHNAVA_INFO.mapsFlagshipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--ph-border-strong)', backgroundColor: 'var(--ph-surface)' }}
            >
              Google Store Profile
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--ph-pink)' }} />
            </a>
          </div>
        </div>

        <div
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
          className="relative mt-12 overflow-hidden"
        >
          <div
            className="animate-marquee gap-5 px-4 sm:px-8"
            style={{
              animation: 'marquee-scroll 34s linear infinite',
              animationPlayState: marqueePaused ? 'paused' : 'running',
            }}
          >
            {[...PEHNAVA_REVIEWS, ...PEHNAVA_REVIEWS].map((rev, idx) => {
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
                    borderColor: 'var(--ph-border)',
                    backgroundColor: 'var(--ph-surface)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--ph-pink-soft)',
                          color: 'var(--ph-pink)',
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
                    style={{ borderColor: 'var(--ph-border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--ph-pink-soft)',
                          color: 'var(--ph-pink)',
                        }}
                      >
                        {initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold">{rev.author}</p>
                        <p className="text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
                          {rev.source}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#D4A017]">★★★★★</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
