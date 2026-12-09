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
import { AVIDAY_GALLERY, AVIDAY_INFO, AVIDAY_REVIEWS } from '../aviday-data'

interface AvidayStudioReviewsProps {
  onOpenDemo: (presetTrack?: string) => void
}

export function AvidayStudioReviews({ onOpenDemo }: AvidayStudioReviewsProps) {
  const [marqueePaused, setMarqueePaused] = useState(false)

  const waCounselUrl = buildWhatsAppUrl(
    AVIDAY_INFO.phoneRaw,
    'Hi Aviday Institute! I would like to book my FREE 3-Day Demo Class at your Vaishali Nagar campus.'
  )

  return (
    <>
      {/* 1. Aviday × Top Thought Studio & Agency Advantage */}
      <section
        id="studio"
        className="py-20 sm:py-28"
        style={{ backgroundColor: 'var(--av-bg)', color: 'var(--av-ink)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--av-accent)' }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Aviday Institute × Top Thought Agency
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Train inside a real
                <br />
                <span style={{ color: 'var(--av-accent)' }}>working production studio.</span>
              </h2>
            </div>

            <a
              href={AVIDAY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-bold transition-opacity hover:opacity-80 md:self-auto"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <Instagram className="h-4 w-4" style={{ color: 'var(--av-accent)' }} />
              {AVIDAY_INFO.instagramHandle} (3.6K+)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Equal-Height 4-Photo Campus & Studio Bento */}
          <div className="mt-10 grid gap-4 md:grid-cols-12">
            {AVIDAY_GALLERY.map((item) => (
              <div
                key={item.src}
                className={`group relative h-[240px] overflow-hidden rounded-3xl border bg-[#111116] sm:h-[300px] md:h-[340px] ${item.span}`}
                style={{ borderColor: 'var(--av-border)' }}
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
                    background: 'linear-gradient(180deg, transparent 0%, rgba(11,11,16,0.88) 100%)',
                  }}
                >
                  <p className="text-xs font-semibold text-white sm:text-sm">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mentor & Sister Agency Dual Spotlight */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Lead Mentor Card */}
            <div
              className="flex flex-col justify-between gap-6 rounded-[2rem] border p-6 sm:flex-row sm:items-center sm:p-8 lg:col-span-7"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <img
                src="/images/aviday/mentor-session.jpg"
                alt="Mentorship session at Aviday Institute Vaishali Nagar"
                loading="lazy"
                className="h-36 w-full shrink-0 rounded-2xl object-cover sm:h-40 sm:w-36"
              />
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: 'var(--av-accent)' }}
                >
                  Lead Mentor · Hands-On Guidance
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight">
                  Mentored by {AVIDAY_INFO.mentorName}
                </h3>
                <p
                  className="mt-2 text-xs leading-relaxed sm:text-sm"
                  style={{ color: 'var(--av-ink-muted)' }}
                >
                  Instead of crowded theory lectures, every student gets direct desk-side critique on
                  editing timelines, VFX shots, and client briefs — praised consistently by Vaishali
                  Nagar students for real-world clarity and support.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: 'var(--av-accent)' }}
                >
                  Attend a Free 3-Day Demo with our Mentors
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Sister Agency Top Thought Card */}
            <div
              className="flex flex-col justify-between rounded-[2rem] border p-6 sm:p-8 lg:col-span-5"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/aviday/topthought-logo.jpg"
                  alt="Top Thought Digital Agency Jaipur"
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--av-accent)' }}>
                    Sister Creative Agency
                  </p>
                  <h3 className="text-lg font-extrabold tracking-tight">
                    Co-Powered by {AVIDAY_INFO.sisterAgency}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--av-ink-muted)' }}>
                Top learners get live behind-the-scenes exposure to commercial ad shoots, podcast
                productions, and real brand campaigns executed by our sister agency{' '}
                <strong>Top Thought</strong>.
              </p>
              <a
                href={waCounselUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--av-cta-bg)', color: 'var(--av-cta-fg)' }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                Talk to Career Counselor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Modern Infinite Google Reviews Marquee (Pauses Only on Hover) */}
      <section
        id="reviews"
        className="overflow-hidden border-y py-20 sm:py-28"
        style={{
          borderColor: 'var(--av-border)',
          backgroundColor: 'var(--av-surface-alt)',
          color: 'var(--av-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--av-accent)' }}
              >
                <Star className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]" />
                Student Voices · Vaishali Nagar
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Real growth,
                <br />
                <span style={{ color: 'var(--av-accent)' }}>real student reviews.</span>
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5 sm:p-6 lg:col-span-5"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {AVIDAY_INFO.rating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-sm text-[#F97316]">★★★★★</div>
                  <p className="mt-0.5 text-xs font-bold">Google Verified Rating</p>
                  <p className="text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
                    Praised for practical labs &amp; Kshitij Sir’s mentorship
                  </p>
                </div>
              </div>
              <a
                href={AVIDAY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--av-border-strong)',
                  backgroundColor: 'var(--av-bg)',
                }}
              >
                Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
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
            {[...AVIDAY_REVIEWS, ...AVIDAY_REVIEWS].map((rev, idx) => {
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
                    borderColor: 'var(--av-border)',
                    backgroundColor: 'var(--av-surface)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--av-accent-soft)',
                          color: 'var(--av-accent)',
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
                    style={{ borderColor: 'var(--av-border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--av-accent-soft)',
                          color: 'var(--av-accent)',
                        }}
                      >
                        {initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold">{rev.author}</p>
                        <p className="text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
                          {rev.badge}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#F97316]">★★★★★</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Visit Campus — E-200, Amrapali Circle, Vaishali Nagar */}
      <section
        id="campus"
        className="py-20 sm:py-28"
        style={{ backgroundColor: 'var(--av-bg)', color: 'var(--av-ink)' }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--av-accent)' }}
            >
              Visit Vaishali Nagar Campus
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Walk in for your
              <br />
              <span style={{ color: 'var(--av-accent)' }}>free 3-day demo class.</span>
            </h2>

            <div className="mt-8 space-y-4 text-sm" style={{ color: 'var(--av-ink-muted)' }}>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--av-accent)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--av-ink)' }}>
                    Campus Address
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">{AVIDAY_INFO.addressFull}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--av-accent)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--av-ink)' }}>
                    Lab Timings
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm">{AVIDAY_INFO.hours} (Sunday Closed)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--av-accent)' }} />
                <div>
                  <p className="font-bold" style={{ color: 'var(--av-ink)' }}>
                    Admissions &amp; Demo Desk
                  </p>
                  <a href={`tel:${AVIDAY_INFO.phoneRaw}`} className="mt-0.5 block text-xs hover:underline sm:text-sm">
                    {AVIDAY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenDemo()}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--av-cta-bg)', color: 'var(--av-cta-fg)' }}
              >
                Book Free 3-Day Demo
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={AVIDAY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-xs font-bold transition-opacity hover:opacity-80"
                style={{
                  borderColor: 'var(--av-border-strong)',
                  backgroundColor: 'var(--av-surface)',
                }}
              >
                <MapPin className="h-4 w-4" />
                Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="overflow-hidden rounded-[2rem] border shadow-sm"
              style={{
                borderColor: 'var(--av-border)',
                backgroundColor: 'var(--av-surface)',
              }}
            >
              <img
                src="/images/aviday/student-abhishek.jpg"
                alt="Abhishek Sharma student success spotlight at Aviday Institute Jaipur"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover object-top"
              />
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t p-5 text-xs"
                style={{ borderColor: 'var(--av-border)' }}
              >
                <div>
                  <p className="font-bold">E-200, Amrapali Circle</p>
                  <p style={{ color: 'var(--av-ink-muted)' }}>Behind Gupta Store · Vaishali Nagar, Jaipur</p>
                </div>
                <a
                  href={AVIDAY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-bold"
                  style={{
                    borderColor: 'var(--av-border-strong)',
                    color: 'var(--av-accent)',
                  }}
                >
                  <Youtube className="h-4 w-4" />
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
