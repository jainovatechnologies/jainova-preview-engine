'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Calendar,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Radio,
  BookOpen,
  Sparkles,
  FileDown,
  Check,
  Send,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { COMMUNITY_VOICES, FAQ_ITEMS, PARTNER_ORGS } from '../karma-data'
import { useKarmaA11y } from './karma-a11y-context'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface KarmaHappeningsSnippetsProps {
  onOpenBooking: (opts?: { service?: string; sliding?: boolean }) => void
}

const UPCOMING_EVENTS = [
  {
    id: 'ev-1',
    date: 'Sat · 14 Dec · 5:00 PM',
    type: 'Peer Support Circle',
    title: 'Queer & Trans Safe-Space Community Circle',
    mode: 'Vasant Vihar Sanctuary · Pay-What-You-Can',
    desc: 'Moderated by our QACP-certified psychologists — a warm, confidential evening of shared stories and grounding.',
  },
  {
    id: 'ev-2',
    date: 'Thu · 19 Dec · 6:30 PM',
    type: 'Interactive Workshop',
    title: 'Somatic Grounding & Nervous System Reset',
    mode: 'Online (Zoom) · Open to All',
    desc: 'Practical trauma-informed tools to calm overwhelm, burnout, and holiday emotional fatigue.',
  },
  {
    id: 'ev-3',
    date: 'Sun · 22 Dec · 11:30 AM',
    type: 'Caregiver Clinic',
    title: 'Mindful & Neurodiversity-Affirming Parenting',
    mode: 'Vasant Vihar & Hybrid',
    desc: 'Led by our RCI-registered child & play specialist — shame-free communication tools for parents.',
  },
  {
    id: 'ev-4',
    date: 'Sat · 28 Dec · 4:00 PM',
    type: 'Therapist Circle',
    title: 'Reflective Case Supervision for Early-Career Therapists',
    mode: 'Online · Led by Manavi Khurana',
    desc: 'Ethics-first peer supervision focused on affirmative, trauma-informed clinical care.',
  },
]

const KARMA_SNIPPETS = [
  {
    id: 'sn-1',
    category: 'MEDIA · FEVER FM ON AIR',
    title: 'Manavi Khurana on Fever FM: Making Queer-Affirmative Therapy Accessible in India',
    readTime: 'Radio Feature',
    icon: Radio,
  },
  {
    id: 'sn-2',
    category: 'CLINICAL GUIDE',
    title: 'What Actually Happens in Your First 50-Minute Therapy Session (Zero-Anxiety Checklist)',
    readTime: '4 min read',
    icon: BookOpen,
  },
  {
    id: 'sn-3',
    category: 'RELATIONAL CARE',
    title: 'Healthy Boundaries, Chosen Family & Navigating Consent Without Guilt',
    readTime: '5 min read',
    icon: Sparkles,
  },
]

function getSlidingTier(fee: number): { label: string; desc: string } {
  if (fee <= 1100) {
    return {
      label: 'Community Supported Tier',
      desc: 'Reserved for students, queer & trans folks, and anyone navigating tight finances. No proof of income needed.',
    }
  }
  if (fee <= 1800) {
    return {
      label: 'Sustaining Tier',
      desc: 'Covers the true cost of a 50-minute confidential session while keeping our practice sustainable.',
    }
  }
  return {
    label: 'Pay-It-Forward Tier',
    desc: 'Covers your session and directly funds reduced-fee sliding scale slots for another community member.',
  }
}

export function KarmaHappeningsSnippets({ onOpenBooking }: KarmaHappeningsSnippetsProps) {
  const { reduceMotion } = useKarmaA11y()
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [slidingFee, setSlidingFee] = useState(1400)
  const [activeRev, setActiveRev] = useState(0)
  const [revPaused, setRevPaused] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [sentNote, setSentNote] = useState(false)

  const revCount = COMMUNITY_VOICES.length
  const tier = getSlidingTier(slidingFee)

  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.kc-scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        })
      })
    }, wrapRef)
    return () => ctx.revert()
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion || revPaused || revCount <= 1) return
    const timer = window.setInterval(() => {
      setActiveRev((i) => (i + 1) % revCount)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [reduceMotion, revPaused, revCount])

  const handleDownloadWorksheet = () => {
    const content = [
      'KARMA CARE — BODY NEUTRALITY & ACCEPTANCE WORKSHEET',
      'Karma Center for Counselling & Well-being · Vasant Vihar, New Delhi & Online',
      '========================================================================',
      '1. Grounding Check-In: List 3 things your body allowed you to experience today.',
      '2. Reframe Critique into Neutrality: Replace one harsh thought with a neutral observation.',
      '3. One Gentle Act of Care Today: Choose rest, hydration, comfort, or boundaries.',
      '',
      'Book a confidential session: +91 98214 77730 | admin@karmacare.in',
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
    <div ref={wrapRef}>
      {/* 1. Interactive Sliding Scale "Pay What Works" Calculator + Free Worksheet (90% Calm Neutrals) */}
      <section
        id="sliding-scale"
        className="kc-scroll-reveal border-b py-20 sm:py-28"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)' }}
      >
        <div className="mx-auto grid max-w-[1400px] gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div
            className="rounded-3xl border p-7 sm:p-10 lg:col-span-7"
            style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
              Financial accessibility
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
              Pay what works for you. No proof of income needed.
            </h2>

            <div className="mt-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--kc-ink-muted)' }}>
                  Slide to explore tiers
                </span>
                <span className="whitespace-nowrap text-3xl font-extrabold tracking-tight" style={{ color: 'var(--kc-plum)' }}>
                  ₹{slidingFee.toLocaleString('en-IN')}
                  <span className="whitespace-nowrap text-xs font-medium opacity-70"> / session</span>
                </span>
              </div>

              <input
                type="range"
                min={800}
                max={2500}
                step={100}
                value={slidingFee}
                onChange={(e) => setSlidingFee(Number(e.target.value))}
                aria-label="Sliding scale session fee"
                className="mt-4 h-2 w-full cursor-pointer accent-[#6B4CE6]"
              />

              <div className="mt-2 flex justify-between text-[11px] font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
                <span>₹800 Community</span>
                <span>₹1,500 Sustaining</span>
                <span>₹2,500 Pay-It-Forward</span>
              </div>
            </div>

            <div
              className="mt-6 rounded-2xl border p-5"
              style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)' }}
            >
              <p className="text-sm font-bold" style={{ color: 'var(--kc-plum)' }}>
                {tier.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--kc-ink-muted)' }}>
                {tier.desc}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking({ sliding: true })}
              className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: 'var(--kc-plum)' }}
            >
              Request Sliding Scale Session
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right: Free Body Neutrality & Acceptance Worksheet (Warm Botanical Stone, NOT Bright Color Fill) */}
          <div
            className="flex flex-col justify-between rounded-3xl border p-7 sm:p-10 lg:col-span-5"
            style={{
              borderColor: 'var(--kc-border-strong)',
              backgroundColor: '#E7E2D8',
              color: '#231F30',
            }}
          >
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2F5D50]">
                <Sparkles className="h-3.5 w-3.5" />
                Free self-care resource
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                Body neutrality &amp; acceptance worksheet.
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">
                Created by Karma Care&apos;s trauma-informed psychologists — a gentle 5-minute
                journaling guide to step out of body critique and back into grounded self-compassion.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleDownloadWorksheet}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#231F30] px-6 py-4 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-[#86EFAC]" />
                    Worksheet downloaded
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4" />
                    Download free worksheet
                  </>
                )}
              </button>
              <p className="mt-2.5 text-center text-xs opacity-70">
                Instant download · No email sign-up required
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Happening This Month — Smooth Horizontal Scrollable Events Rail */}
      <section
        id="events"
        className="kc-scroll-reveal border-b py-20 sm:py-28"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-terracotta)' }}>
                What&apos;s happening this month
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
                Community circles &amp; workshops.
              </h2>
            </div>
            <p className="text-xs font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
              Swipe or scroll horizontally · Online &amp; Vasant Vihar
            </p>
          </div>

          <div className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            {UPCOMING_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col justify-between rounded-3xl border p-7 transition-colors hover:border-[#6B4CE6]"
                style={{
                  borderColor: 'var(--kc-border-strong)',
                  backgroundColor: 'var(--kc-surface)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span
                      className="rounded-full px-3 py-1 text-[11px]"
                      style={{ backgroundColor: 'var(--kc-plum-soft)', color: 'var(--kc-plum)' }}
                    >
                      {ev.type}
                    </span>
                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--kc-terracotta)' }}>
                      <Calendar className="h-3.5 w-3.5" />
                      {ev.date}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold leading-snug tracking-[-0.02em]">
                    {ev.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--kc-ink-muted)' }}>
                    {ev.desc}
                  </p>
                </div>

                <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--kc-border)' }}>
                  <p className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--kc-ink-muted)' }}>
                    <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--kc-plum)' }} />
                    {ev.mode}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ service: ev.title })}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                    style={{ color: 'var(--kc-plum)' }}
                  >
                    Reserve your spot <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Snippets from Karma + Partner Orgs */}
          <div className="mt-20 border-t pt-16" style={{ borderColor: 'var(--kc-border)' }}>
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
              Snippets from Karma
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
              Media, essays &amp; clinical notes.
            </h3>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {KARMA_SNIPPETS.map((sn) => {
                const Icon = sn.icon
                return (
                  <article
                    key={sn.id}
                    className="flex flex-col justify-between rounded-3xl border p-6 transition-colors hover:border-[#6B4CE6]"
                    style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                        <span style={{ color: 'var(--kc-plum)' }}>{sn.category}</span>
                        <Icon className="h-4 w-4" style={{ color: 'var(--kc-terracotta)' }} />
                      </div>
                      <h4 className="mt-4 text-lg font-bold leading-snug tracking-[-0.02em]">
                        {sn.title}
                      </h4>
                    </div>
                    <p className="mt-5 text-xs font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
                      {sn.readTime} · Karma Care Journal
                    </p>
                  </article>
                )
              })}
            </div>

            <div className="mt-14 border-t pt-10 text-center" style={{ borderColor: 'var(--kc-border)' }}>
              <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--kc-ink-muted)' }}>
                Trusted for Workplace Wellbeing &amp; DEI Workshops By
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
                {PARTNER_ORGS.map((org) => (
                  <span key={org} className="text-base font-extrabold tracking-tight opacity-70 sm:text-lg">
                    {org}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What People Say About Us — Infinite Auto-Playing 3D Carousel (Pauses Only on Hover) */}
      <section
        className="overflow-hidden border-b py-20 sm:py-28"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)' }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
                What people say about us · 4.7★ Google
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
                What feeling safe sounds like.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveRev((i) => (i - 1 + revCount) % revCount)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveRev((i) => (i + 1) % revCount)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <motion.div
            onMouseEnter={() => setRevPaused(true)}
            onMouseLeave={() => setRevPaused(false)}
            onPanEnd={(_, info) => {
              if (info.offset.x < -40) setActiveRev((i) => (i + 1) % revCount)
              else if (info.offset.x > 40) setActiveRev((i) => (i - 1 + revCount) % revCount)
            }}
            className="relative mt-10 flex h-[280px] items-center justify-center touch-pan-y"
            style={{ perspective: '1200px' }}
          >
            {COMMUNITY_VOICES.map((voice, idx) => {
              let offset = idx - activeRev
              if (offset > revCount / 2) offset -= revCount
              if (offset < -revCount / 2) offset += revCount
              const isCenter = offset === 0

              return (
                <motion.article
                  key={voice.id}
                  onClick={() => setActiveRev(idx)}
                  animate={{
                    x: offset * 290,
                    scale: isCenter ? 1 : 0.85,
                    rotateY: offset * -20,
                    opacity: isCenter ? 1 : 0.55,
                    zIndex: isCenter ? 20 : 10,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  style={{
                    transformStyle: 'preserve-3d',
                    borderColor: isCenter ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                    backgroundColor: 'var(--kc-bg)',
                  }}
                  className="absolute flex h-[240px] w-[310px] sm:w-[450px] cursor-pointer select-none flex-col justify-between rounded-3xl border p-7 shadow-xl"
                >
                  <p className="text-xs font-medium leading-relaxed sm:text-sm" style={{ color: 'var(--kc-ink)' }}>
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                  <div className="border-t pt-3" style={{ borderColor: 'var(--kc-border)' }}>
                    <p className="text-xs font-bold">{voice.author}</p>
                    <p className="mt-0.5 text-[11px]" style={{ color: 'var(--kc-ink-muted)' }}>
                      {voice.context}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. Write to Us + FAQ */}
      <section
        id="faq"
        className="kc-scroll-reveal mx-auto max-w-[1400px] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div
            className="rounded-3xl border p-7 sm:p-8 lg:col-span-5"
            style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-terracotta)' }}>
              Write to us
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Have a question before booking?
            </h2>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
              Reach our care coordinator confidentially — or message us directly on WhatsApp.
            </p>

            {sentNote ? (
              <div
                className="mt-6 rounded-2xl border p-5 text-sm font-medium"
                style={{ borderColor: 'var(--kc-plum)', backgroundColor: 'var(--kc-plum-soft)' }}
              >
                Thank you, <strong>{name}</strong>. Your confidential note has been received — you
                can also reach us on WhatsApp at <strong>+91 98214 77730</strong>.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (name.trim() && note.trim()) setSentNote(true)
                }}
                className="mt-5 space-y-3"
              >
                <input
                  id="kc-note-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Chosen name & pronouns"
                  className="w-full rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
                />
                <input
                  id="kc-note-contact"
                  name="contact"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or phone (for reply)"
                  className="w-full rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
                />
                <textarea
                  id="kc-note-message"
                  name="message"
                  rows={3}
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share whatever feels comfortable..."
                  className="w-full rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-bg)' }}
                />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--kc-plum)' }}
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" />
                    Send confidential note
                  </button>
                  <a
                    href={buildWhatsAppUrl('919821477730', 'Hello Karma Care, I have a quick question before booking.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-3 text-xs font-bold"
                    style={{ borderColor: 'var(--kc-border-strong)' }}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
              Frequently asked questions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Clarity before your first session.
            </h2>
            <div
              className="mt-6 divide-y rounded-3xl border px-6"
              style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
            >
              {FAQ_ITEMS.map((item, idx) => (
                <div key={item.q} className="py-5" style={{ borderColor: 'var(--kc-border)' }}>
                  <button
                    type="button"
                    aria-expanded={openFaq === idx}
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold"
                  >
                    <span>{item.q}</span>
                    <span className="text-lg font-normal">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--kc-ink-muted)' }}>
                      {item.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Grounded Calm Crisis Support Section (Dedicated Section, Not Hidden in Footer) */}
      <section
        id="crisis"
        aria-label="Crisis support and immediate helplines"
        className="relative overflow-hidden py-16 sm:py-20"
        style={{ backgroundColor: '#17131F', color: '#F4EEE6' }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          {/* Calm Breathing Circle */}
          <div className="flex items-center justify-center lg:col-span-4">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <span className="kc-ring absolute inset-0 rounded-full border border-[#B9A4E8]/40" />
              <span
                className="kc-ring absolute inset-4 rounded-full border border-[#E88A6F]/35"
                style={{ animationDelay: '2s' }}
              />
              <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/20 bg-white/5 text-center backdrop-blur-xs">
                <ShieldCheck className="h-5 w-5 text-[#B9A4E8]" />
                <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
                  Breathe
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E88A6F]">
              You are not a burden · Immediate support
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
              Need someone to talk to right now?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
              Karma Care is an appointment-based counselling &amp; psychiatry practice and is{' '}
              <strong className="text-white">not an emergency crisis center</strong>. If you or
              someone you love is in immediate distress, please call these free, confidential
              helplines right away:
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+912227546669"
                className="inline-flex items-center gap-2 rounded-full bg-[#D94B2B] px-6 py-3.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" />
                Aasra (24×7): +91 2227546669
              </a>
              <a
                href="tel:+919152987821"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4" />
                iCall: +91 9152987821
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
