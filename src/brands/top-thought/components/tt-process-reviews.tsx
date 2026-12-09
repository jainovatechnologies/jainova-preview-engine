'use client'

import React, { useState } from 'react'
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Star,
  Youtube,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { TT_INFO, TT_PROCESS, TT_REVIEWS } from '../tt-data'

interface TTProcessReviewsProps {
  onOpenAudit: (presetService?: string) => void
}

export function TTProcessReviews({ onOpenAudit }: TTProcessReviewsProps) {
  const [marqueePaused, setMarqueePaused] = useState(false)

  const waUrl = buildWhatsAppUrl(
    TT_INFO.phoneRaw,
    'Hi Top Thought! I would like to book a free 15-minute Brand Growth Audit for my business.'
  )

  return (
    <>
      {/* 1. 3-Step Agency Growth System */}
      <section
        id="process"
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
                <Sparkles className="h-3.5 w-3.5" />
                How We Scale Brands
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                From silent profile to
                <br />
                <span style={{ color: 'var(--tt-gold)' }}>inbound lead machine.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="inline-flex items-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.02] md:self-auto"
              style={{ backgroundColor: 'var(--tt-cta-bg)', color: 'var(--tt-cta-fg)' }}
            >
              Start Your 90-Day Plan
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TT_PROCESS.map((p) => (
              <div
                key={p.step}
                className="flex flex-col justify-between rounded-[2rem] border p-7 sm:p-8"
                style={{
                  borderColor: 'var(--tt-border)',
                  backgroundColor: 'var(--tt-surface)',
                }}
              >
                <div>
                  <span
                    className="text-4xl font-extrabold tracking-tighter opacity-90"
                    style={{ color: 'var(--tt-gold)' }}
                  >
                    {p.step}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold tracking-tight sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--tt-ink-muted)' }}>
                    {p.desc}
                  </p>
                </div>
                <div className="mt-6 h-px w-full" style={{ backgroundColor: 'var(--tt-border)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Modern Infinite Client Testimonials Marquee (Pauses Only on Hover) */}
      <section
        id="reviews"
        className="overflow-hidden py-20 sm:py-28"
        style={{ backgroundColor: 'var(--tt-bg)', color: 'var(--tt-ink)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--tt-gold)' }}
              >
                <Star className="h-3.5 w-3.5 fill-[#E0B454] text-[#E0B454]" />
                Client &amp; Brand Feedback
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Trusted by founders
                <br />
                <span style={{ color: 'var(--tt-gold)' }}>who care about results.</span>
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5 sm:p-6 lg:col-span-5"
              style={{
                borderColor: 'var(--tt-border-strong)',
                backgroundColor: 'var(--tt-surface)',
              }}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--tt-gold)' }}>
                  Active Agency Community
                </p>
                <p className="mt-1 text-2xl font-extrabold">{TT_INFO.followers} on Instagram</p>
                <p className="text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
                  Social Media · Ads · Branding · Podcast Studio
                </p>
              </div>
              <a
                href={TT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-bold transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--tt-border-strong)', backgroundColor: 'var(--tt-bg)' }}
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Smooth Infinite Horizontal Marquee — pauses ONLY on hover */}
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
            {[...TT_REVIEWS, ...TT_REVIEWS].map((rev, idx) => {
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
                    borderColor: 'var(--tt-border)',
                    backgroundColor: 'var(--tt-surface)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--tt-gold-soft)',
                          color: 'var(--tt-gold)',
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
                    style={{ borderColor: 'var(--tt-border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--tt-gold-soft)',
                          color: 'var(--tt-gold)',
                        }}
                      >
                        {initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold">{rev.author}</p>
                        <p className="text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
                          {rev.role}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#E0B454]">★★★★★</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Final CTA & Jaipur Studio Contact */}
      <section
        id="contact"
        className="border-t py-20 sm:py-28"
        style={{
          borderColor: 'var(--tt-border)',
          backgroundColor: 'var(--tt-surface-alt)',
          color: 'var(--tt-ink)',
        }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--tt-gold)' }}>
              Let’s Grow Your Brand
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Ready to scale your
              <br />
              <span style={{ color: 'var(--tt-gold)' }}>reach &amp; revenue?</span>
            </h2>
            <p className="mt-4 max-w-lg text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--tt-ink-muted)' }}>
              Book a free 15-minute Brand Growth Audit with our Jaipur team. We’ll review your
              Instagram, ad funnel, and website — and hand you a clear action plan with zero fluff.
            </p>

            <div className="mt-7 space-y-3 text-sm" style={{ color: 'var(--tt-ink-muted)' }}>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--tt-gold)' }} />
                <span>{TT_INFO.area} · Working with brands across India</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--tt-gold)' }} />
                <span>{TT_INFO.hours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0" style={{ color: 'var(--tt-gold)' }} />
                <a href={`tel:${TT_INFO.phoneRaw}`} className="font-bold hover:underline" style={{ color: 'var(--tt-ink)' }}>
                  {TT_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--tt-cta-bg)', color: 'var(--tt-cta-fg)' }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-xs font-bold transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--tt-border-strong)', backgroundColor: 'var(--tt-surface)' }}
              >
                Book Strategy Call
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="overflow-hidden rounded-[2rem] border shadow-sm"
              style={{
                borderColor: 'var(--tt-border)',
                backgroundColor: 'var(--tt-surface)',
              }}
            >
              <img
                src="/images/top-thought/camera-bts.jpg"
                alt="Top Thought Jaipur digital marketing and video production studio"
                loading="lazy"
                className="aspect-[16/10.5] w-full object-cover object-center"
              />
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t p-5 text-xs"
                style={{ borderColor: 'var(--tt-border)' }}
              >
                <div>
                  <p className="font-extrabold">TOP THOUGHT STUDIO</p>
                  <p style={{ color: 'var(--tt-ink-muted)' }}>{TT_INFO.tagline} · {TT_INFO.city}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={TT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-bold"
                    style={{ borderColor: 'var(--tt-border-strong)', color: 'var(--tt-gold)' }}
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                  <a
                    href={TT_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-bold"
                    style={{ borderColor: 'var(--tt-border-strong)', color: 'var(--tt-gold)' }}
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
