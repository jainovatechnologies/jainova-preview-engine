'use client'

import React, { useState } from 'react'
import {
  HeartHandshake,
  Lock,
  Sparkles,
  FileDown,
  ChevronDown,
  Check,
  Quote,
} from 'lucide-react'
import { COMMUNITY_VOICES, FAQ_ITEMS, PARTNER_ORGS } from '../karma-data'

interface KarmaSlidingScaleAndPartnersProps {
  onOpenSlidingScaleBooking: () => void
}

export function KarmaSlidingScaleAndPartners({
  onOpenSlidingScaleBooking,
}: KarmaSlidingScaleAndPartnersProps) {
  const [downloaded, setDownloaded] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const handleDownloadWorksheet = () => {
    const content = [
      'KARMA CARE — BODY NEUTRALITY & ACCEPTANCE REFLECTION WORKSHEET',
      'Karma Center for Counselling & Well-being · Vasant Vihar, New Delhi & Online',
      '========================================================================',
      '',
      '1. Grounding Check-In (No Judgment):',
      '   Today, my body helped me do these three everyday things:',
      '   - _______________________________________________________',
      '   - _______________________________________________________',
      '   - _______________________________________________________',
      '',
      '2. Shifting From Critique to Neutrality:',
      '   Notice one critical thought about your body. Rewrite it as a neutral fact:',
      '   Example: "I dislike my arms" -> "My arms allow me to hug, carry, and create."',
      '   Your neutral statement: ______________________________________________',
      '',
      '3. One Gentle Act of Care Today:',
      '   (Hydration, resting without guilt, wearing comfortable clothes, unfollowing an account)',
      '   Today I choose: ______________________________________________________',
      '',
      'Need a warm, affirming space to talk? Book a confidential session at karmacare.in or +91 98214 77730.',
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Karma-Care-Body-Neutrality-Worksheet.txt'
    a.click()
    URL.revokeObjectURL(url)
    setDownloaded(true)
    window.setTimeout(() => setDownloaded(false), 3000)
  }

  return (
    <>
      {/* Financial Accessibility, Transparency & Free Resource Section */}
      <section
        id="sliding-scale"
        className="border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--kc-border)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Stigma-Free Sliding Scale Card */}
            <div
              className="rounded-3xl border p-7 sm:p-10 lg:col-span-7"
              style={{
                borderColor: 'var(--kc-border-strong)',
                backgroundColor: 'var(--kc-surface)',
              }}
            >
              <p
                className="text-xs font-bold uppercase tracking-[0.18em]"
                style={{ color: 'var(--kc-terracotta)' }}
              >
                Financial Accessibility
              </p>
              <h2
                className="mt-2 text-3xl sm:text-4xl leading-tight"
                style={{
                  fontFamily: 'var(--font-fraunces), Georgia, serif',
                  color: 'var(--kc-ink)',
                }}
              >
                therapy shouldn&apos;t only belong to those who can afford full fees.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
                We maintain dedicated <strong>Sliding Scale</strong> slots for students, queer and
                trans community members, early-career professionals, and anyone navigating financial
                barriers. Requesting a sliding scale is completely stigma-free — simply toggle it
                while booking.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div
                  className="rounded-2xl border p-4"
                  style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
                >
                  <Lock className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                  <p className="mt-2 text-sm font-bold">Strict Confidentiality</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
                    Your identity, pronouns, and session notes remain strictly between you and your
                    clinician.
                  </p>
                </div>

                <div
                  className="rounded-2xl border p-4"
                  style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
                >
                  <HeartHandshake className="h-4 w-4" style={{ color: 'var(--kc-sage)' }} />
                  <p className="mt-2 text-sm font-bold">Vasant Vihar &amp; Online</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
                    Choose quiet in-person sessions in South Delhi or private video care from
                    anywhere in India.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenSlidingScaleBooking}
                className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--kc-terracotta)', color: '#FAF7F2' }}
              >
                Request a Sliding Scale Session
              </button>
            </div>

            {/* Right: Free Self-Care Resource Card */}
            <div
              className="flex flex-col justify-between rounded-3xl p-7 sm:p-10 text-[#FAF7F2] lg:col-span-5"
              style={{ backgroundColor: '#2F5D50' }}
            >
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4EAE2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Free Community Resource
                </p>
                <h3
                  className="mt-3 text-2xl sm:text-3xl leading-snug"
                  style={{ fontFamily: 'var(--font-fraunces), Georgia, serif' }}
                >
                  Body Neutrality &amp; Acceptance Worksheet
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Crafted by Karma Care&apos;s trauma-informed psychologists — a gentle 5-minute
                  journaling guide to step out of body critique and back into grounded self-compassion.
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleDownloadWorksheet}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#1E1B24] transition-opacity hover:opacity-90"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-4 w-4 text-[#2F5D50]" />
                      Worksheet Downloaded
                    </>
                  ) : (
                    <>
                      <FileDown className="h-4 w-4" />
                      Download Free Worksheet
                    </>
                  )}
                </button>
                <p className="mt-2.5 text-center text-xs text-white/75">
                  Instant download · No email sign-up required
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Organizations + Warm Community Voices */}
      <section
        id="partners"
        className="border-t py-16 sm:py-20"
        style={{
          borderColor: 'var(--kc-border)',
          backgroundColor: 'var(--kc-surface)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: 'var(--kc-ink-muted)' }}
            >
              Trusted for Workplace Wellbeing &amp; DEI Workshops By
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {PARTNER_ORGS.map((org) => (
                <span
                  key={org}
                  className="text-base sm:text-lg font-bold tracking-tight opacity-75"
                  style={{ color: 'var(--kc-ink)' }}
                >
                  {org}
                </span>
              ))}
            </div>
          </div>

          {/* Warm Community Reflections */}
          <div className="mt-16 border-t pt-14" style={{ borderColor: 'var(--kc-border)' }}>
            <div className="max-w-2xl">
              <p
                className="text-xs font-bold uppercase tracking-[0.18em]"
                style={{ color: 'var(--kc-plum)' }}
              >
                Community Voices · 4.7★ Google Rating
              </p>
              <h2
                className="mt-2 text-3xl sm:text-4xl"
                style={{
                  fontFamily: 'var(--font-fraunces), Georgia, serif',
                  color: 'var(--kc-ink)',
                }}
              >
                what feeling safe in therapy sounds like.
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {COMMUNITY_VOICES.map((voice) => (
                <article
                  key={voice.id}
                  className="flex flex-col justify-between rounded-3xl border p-6"
                  style={{
                    borderColor: 'var(--kc-border-strong)',
                    backgroundColor: 'var(--kc-bg)',
                  }}
                >
                  <div>
                    <Quote className="h-5 w-5 opacity-40" style={{ color: 'var(--kc-plum)' }} />
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--kc-ink)' }}>
                      &ldquo;{voice.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t pt-3.5" style={{ borderColor: 'var(--kc-border)' }}>
                    <p className="text-xs font-bold">{voice.author}</p>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--kc-ink-muted)' }}>
                      {voice.context}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--kc-sage)' }}
          >
            Gentle Clarity
          </p>
          <h2
            className="mt-2 text-3xl sm:text-4xl"
            style={{
              fontFamily: 'var(--font-fraunces), Georgia, serif',
              color: 'var(--kc-ink)',
            }}
          >
            frequently asked questions.
          </h2>
        </div>

        <div className="mt-8 divide-y rounded-3xl border px-6" style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={item.q} className="py-5" style={{ borderColor: 'var(--kc-border)' }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold"
                  style={{ color: 'var(--kc-ink)' }}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
                    {item.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
