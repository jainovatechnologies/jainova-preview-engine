'use client'

import React, { useEffect, useState } from 'react'
import { X, ArrowLeft, ArrowRight, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'

interface KarmaBookingFlowProps {
  isOpen?: boolean
  onClose?: () => void
  isStandalonePage?: boolean
  initialService?: string
  initialClinician?: string
  initialSlidingScale?: boolean
}

const SERVICES = [
  'Individual & Queer-Affirmative Therapy',
  'Couples & Relationship Care',
  'Trauma-Informed Psychiatry',
  'Child, Adolescent & Play Therapy',
  'Therapist Supervision / Corporate Wellness',
]

const TIME_SLOTS = [
  'Weekday Mornings (10 AM – 1 PM)',
  'Weekday Afternoons (2 PM – 5 PM)',
  'Weekday Evenings (5 PM – 8 PM)',
  'Saturday Slots',
]

export function KarmaBookingFlow({
  isOpen = true,
  onClose,
  isStandalonePage = false,
  initialService,
  initialClinician,
  initialSlidingScale = false,
}: KarmaBookingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [service, setService] = useState(initialService || SERVICES[0])
  const [clinician, setClinician] = useState(initialClinician || 'Match me with the best fit')
  const [mode, setMode] = useState<'Online (Video)' | 'In-Person (Vasant Vihar)'>('Online (Video)')
  const [queerAffirmative, setQueerAffirmative] = useState(true)
  const [slidingScale, setSlidingScale] = useState(initialSlidingScale)
  const [language, setLanguage] = useState('English')
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2])
  const [clientName, setClientName] = useState('')
  const [pronouns, setPronouns] = useState('')

  useEffect(() => {
    if (initialService) setService(initialService)
  }, [initialService])

  useEffect(() => {
    if (initialClinician) setClinician(initialClinician)
  }, [initialClinician])

  useEffect(() => {
    setSlidingScale(initialSlidingScale)
  }, [initialSlidingScale])

  useEffect(() => {
    if (isStandalonePage || !isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, isStandalonePage, onClose])

  if (!isStandalonePage && !isOpen) return null

  const summaryMessage = [
    `Hello Karma Care team 🌿`,
    `I would like to request a confidential appointment:`,
    '',
    `• Care Type: ${service}`,
    `• Clinician Preference: ${clinician}`,
    `• Mode: ${mode}`,
    `• Preferred Language: ${language}`,
    `• Queer & Trans Affirmative Priority: ${queerAffirmative ? 'Yes' : 'Open'}`,
    `• Sliding Scale Request: ${slidingScale ? 'Yes, please share sliding scale options' : 'Standard fee'}`,
    `• Preferred Time Window: ${timeSlot}`,
    clientName.trim()
      ? `• Name / Pronouns: ${clientName.trim()}${pronouns.trim() ? ` (${pronouns.trim()})` : ''}`
      : null,
    '',
    `Thank you for holding a safe space.`,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappUrl = buildWhatsAppUrl('919821477730', summaryMessage)
  const mailtoUrl = `mailto:admin@karmacare.in?subject=${encodeURIComponent(
    `Confidential Session Request — ${service}`
  )}&body=${encodeURIComponent(summaryMessage)}`

  const innerContent = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div
        className="flex items-start justify-between gap-4 border-b px-6 py-5"
        style={{ borderColor: 'var(--kc-border)' }}
      >
        <div>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--kc-sage)' }}
          >
            Step {step} of 3 · Strictly Confidential
          </p>
          <h2
            className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em]"
            style={{ color: 'var(--kc-ink)' }}
          >
            Take a Gentle First Step
          </h2>
        </div>

        {!isStandalonePage && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking flow"
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--kc-border-strong)', color: 'var(--kc-ink)' }}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Gentle Progress Bar */}
      <div className="h-1 w-full" style={{ backgroundColor: 'var(--kc-border)' }}>
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${(step / 3) * 100}%`,
            backgroundColor: 'var(--kc-plum)',
          }}
        />
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {step === 1 && (
          <>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--kc-ink-muted)' }}>
                1. What kind of support are you looking for?
              </p>
              <div className="mt-3 space-y-2">
                {SERVICES.map((srv) => {
                  const active = service === srv
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => setService(srv)}
                      className="flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-colors"
                      style={{
                        borderColor: active ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                        backgroundColor: active ? 'var(--kc-plum-soft)' : 'var(--kc-surface)',
                        color: 'var(--kc-ink)',
                      }}
                    >
                      <span>{srv}</span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--kc-plum)' }} />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="kc-clinician-select"
                className="block text-xs font-bold uppercase tracking-[0.14em]"
                style={{ color: 'var(--kc-ink-muted)' }}
              >
                Preferred Clinician (Optional)
              </label>
              <select
                id="kc-clinician-select"
                value={clinician}
                onChange={(e) => setClinician(e.target.value)}
                className="mt-2 w-full rounded-xl border px-3.5 py-3 text-sm outline-none"
                style={{
                  borderColor: 'var(--kc-border-strong)',
                  backgroundColor: 'var(--kc-surface)',
                  color: 'var(--kc-ink)',
                }}
              >
                <option value="Match me with the best fit">Match me with the best fit</option>
                <option value="Manavi Khurana (She/Her)">Manavi Khurana (She/Her)</option>
                <option value="Akhil Nair (He/Him)">Akhil Nair (He/Him)</option>
                <option value="Himani Bector (She/Her)">Himani Bector (She/Her)</option>
                <option value="Dr. Prerna Maheshwari (She/Her)">Dr. Prerna Maheshwari (She/Her)</option>
              </select>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--kc-ink-muted)' }}>
                Session Mode
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {(['Online (Video)', 'In-Person (Vasant Vihar)'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className="rounded-2xl border px-3.5 py-3 text-xs sm:text-sm font-semibold transition-colors"
                    style={{
                      borderColor: mode === m ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                      backgroundColor: mode === m ? 'var(--kc-plum)' : 'var(--kc-surface)',
                      color: mode === m ? '#FAF7F2' : 'var(--kc-ink)',
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--kc-ink-muted)' }}>
                Preferred Language
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['English', 'Hindi', 'Kannada', 'Malayalam'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className="rounded-full border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: language === lang ? 'var(--kc-sage)' : 'var(--kc-border-strong)',
                      backgroundColor: language === lang ? 'var(--kc-sage)' : 'var(--kc-surface)',
                      color: language === lang ? '#FAF7F2' : 'var(--kc-ink)',
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label
                className="flex cursor-pointer items-start gap-3 rounded-2xl border p-4"
                style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
              >
                <input
                  type="checkbox"
                  checked={queerAffirmative}
                  onChange={(e) => setQueerAffirmative(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#4A2574]"
                />
                <span className="text-xs sm:text-sm">
                  <strong className="block">Prioritize Queer &amp; Trans Affirmative Match</strong>
                  <span style={{ color: 'var(--kc-ink-muted)' }}>
                    Connect me with a QACP-trained or queer-affirmative clinician.
                  </span>
                </span>
              </label>

              <label
                className="flex cursor-pointer items-start gap-3 rounded-2xl border p-4"
                style={{
                  borderColor: slidingScale ? 'var(--kc-terracotta)' : 'var(--kc-border-strong)',
                  backgroundColor: 'var(--kc-surface)',
                }}
              >
                <input
                  type="checkbox"
                  checked={slidingScale}
                  onChange={(e) => setSlidingScale(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#A83E26]"
                />
                <span className="text-xs sm:text-sm">
                  <strong className="block">Request Sliding Scale Financial Accessibility</strong>
                  <span style={{ color: 'var(--kc-ink-muted)' }}>
                    Stigma-free reduced fee options for students and anyone needing financial support.
                  </span>
                </span>
              </label>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--kc-ink-muted)' }}>
                Preferred Time Window
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className="rounded-xl border px-3.5 py-3 text-left text-xs font-semibold"
                    style={{
                      borderColor: timeSlot === slot ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                      backgroundColor: timeSlot === slot ? 'var(--kc-plum-soft)' : 'var(--kc-surface)',
                      color: 'var(--kc-ink)',
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
                  Chosen Name (Optional)
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="What should we call you?"
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--kc-border-strong)',
                    backgroundColor: 'var(--kc-surface)',
                    color: 'var(--kc-ink)',
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold" style={{ color: 'var(--kc-ink-muted)' }}>
                  Pronouns (Optional)
                </label>
                <input
                  type="text"
                  value={pronouns}
                  onChange={(e) => setPronouns(e.target.value)}
                  placeholder="e.g. They/Them, She/Her"
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--kc-border-strong)',
                    backgroundColor: 'var(--kc-surface)',
                    color: 'var(--kc-ink)',
                  }}
                />
              </div>
            </div>

            <div
              className="rounded-2xl border p-4 text-xs leading-relaxed"
              style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)', color: 'var(--kc-ink-muted)' }}
            >
              <p className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--kc-ink)' }}>
                <ShieldCheck className="h-4 w-4" style={{ color: 'var(--kc-sage)' }} />
                Ready to send your confidential request
              </p>
              <p className="mt-1">
                {service} · {mode} · {language}
                {slidingScale ? ' · Sliding Scale Requested' : ''}
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-sm font-semibold text-[#FAF7F2] transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--kc-plum)' }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#86EFAC]" />
                <span>
                  Confirm on WhatsApp
                  <span className="hidden sm:inline"> (+91 98214 77730)</span>
                </span>
              </a>

              <a
                href={mailtoUrl}
                className="flex w-full items-center justify-center gap-2 rounded-full border px-4 py-3 text-center text-xs font-semibold transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--kc-border-strong)', color: 'var(--kc-ink)' }}
              >
                <Mail className="h-4 w-4 shrink-0" />
                Prefer Email? Send to admin@karmacare.in
              </a>
            </div>
          </>
        )}
      </div>

      {/* Step Footer Navigation */}
      <div
        className="flex items-center justify-between border-t px-6 py-4"
        style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-surface)' }}
      >
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
            className="inline-flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--kc-ink-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        ) : (
          <span className="text-xs" style={{ color: 'var(--kc-ink-muted)' }}>
            No payment required to inquire
          </span>
        )}

        {step < 3 && (
          <button
            type="button"
            onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-[#FAF7F2]"
            style={{ backgroundColor: 'var(--kc-plum)' }}
          >
            Continue
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )

  if (isStandalonePage) {
    return (
      <div
        className="mx-auto my-8 max-w-2xl overflow-hidden rounded-3xl border shadow-sm"
        style={{
          borderColor: 'var(--kc-border-strong)',
          backgroundColor: 'var(--kc-bg)',
        }}
      >
        {innerContent}
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        aria-label="Confidential session booking"
        className="h-full w-full max-w-[490px] border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--kc-bg)',
          borderColor: 'var(--kc-border-strong)',
          color: 'var(--kc-ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {innerContent}
      </aside>
    </div>
  )
}
