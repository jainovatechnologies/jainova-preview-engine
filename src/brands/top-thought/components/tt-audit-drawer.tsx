'use client'

import React, { useEffect, useState } from 'react'
import { Briefcase, Sparkles, TrendingUp, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { TT_INFO, TT_SERVICES } from '../tt-data'
import { useTTTheme } from './tt-theme-context'

interface TTAuditDrawerProps {
  open: boolean
  initialService?: string
  onClose: () => void
}

const BUDGETS = ['₹15K – ₹30K / mo', '₹30K – ₹60K / mo', '₹60K+ / Full Scale', 'One-Time Project']

export function TTAuditDrawer({ open, initialService, onClose }: TTAuditDrawerProps) {
  const { setLocked } = useTTTheme()
  const [brandName, setBrandName] = useState('')
  const [instaHandle, setInstaHandle] = useState('')
  const [service, setService] = useState(initialService || TT_SERVICES[0].title)
  const [budget, setBudget] = useState(BUDGETS[1])

  useEffect(() => {
    if (initialService) setService(initialService)
  }, [initialService, open])

  // Strict scroll lock: eliminates background scrolling & double scrollbars
  useEffect(() => {
    setLocked(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setLocked(false)
    }
  }, [open, onClose, setLocked])

  if (!open) return null

  const msg = [
    'Hi Top Thought! I would like to book a FREE Brand Growth Audit:',
    `• Brand / Name: ${brandName.trim() || 'Business Owner'}`,
    instaHandle.trim() ? `• Instagram / Website: ${instaHandle.trim()}` : null,
    `• Primary Goal: ${service}`,
    `• Monthly Budget Range: ${budget}`,
  ]
    .filter(Boolean)
    .join('\n')

  const waUrl = buildWhatsAppUrl(TT_INFO.phoneRaw, msg)

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Book Free Brand Growth Audit with Top Thought"
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{ backgroundColor: 'var(--tt-bg)', color: 'var(--tt-ink)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex shrink-0 items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--tt-border)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--tt-gold)' }}>
              Free 15-Min Strategy Call
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold">Book Brand Growth Audit</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--tt-border-strong)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div data-lenis-prevent className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5">
          <div>
            <label htmlFor="tt-brand-name" className="block text-xs font-bold" style={{ color: 'var(--tt-ink-muted)' }}>
              Your Name &amp; Business
            </label>
            <input
              id="tt-brand-name"
              name="brandName"
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g. Aarav — Cafe / Clinic / D2C Brand"
              className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: 'var(--tt-border-strong)',
                backgroundColor: 'var(--tt-surface)',
                color: 'var(--tt-ink)',
              }}
            />
          </div>

          <div>
            <label htmlFor="tt-insta" className="block text-xs font-bold" style={{ color: 'var(--tt-ink-muted)' }}>
              Instagram Handle or Website (Optional)
            </label>
            <input
              id="tt-insta"
              name="instaHandle"
              type="text"
              value={instaHandle}
              onChange={(e) => setInstaHandle(e.target.value)}
              placeholder="@yourbrand"
              className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: 'var(--tt-border-strong)',
                backgroundColor: 'var(--tt-surface)',
                color: 'var(--tt-ink)',
              }}
            />
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--tt-ink-muted)' }}>
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
              What Do You Want to Scale?
            </p>
            <div className="mt-2 space-y-2">
              {TT_SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setService(s.title)}
                  className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors"
                  style={{
                    borderColor: service === s.title ? 'var(--tt-gold)' : 'var(--tt-border)',
                    backgroundColor: service === s.title ? 'var(--tt-gold-soft)' : 'var(--tt-surface)',
                    color: service === s.title ? 'var(--tt-gold)' : 'var(--tt-ink)',
                  }}
                >
                  <span>{s.title}</span>
                  <TrendingUp className="h-3.5 w-3.5 shrink-0 opacity-70" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--tt-ink-muted)' }}>
              <Briefcase className="h-3.5 w-3.5" style={{ color: 'var(--tt-gold)' }} />
              Estimated Budget Range
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {BUDGETS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className="rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                  style={{
                    borderColor: budget === b ? 'var(--tt-gold)' : 'var(--tt-border)',
                    backgroundColor: budget === b ? 'var(--tt-gold-soft)' : 'var(--tt-surface)',
                    color: budget === b ? 'var(--tt-gold)' : 'var(--tt-ink)',
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="shrink-0 border-t p-5"
          style={{ borderColor: 'var(--tt-border)', backgroundColor: 'var(--tt-surface)' }}
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-sm font-bold transition-opacity hover:opacity-95"
            style={{ backgroundColor: 'var(--tt-cta-bg)', color: 'var(--tt-cta-fg)' }}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Book Audit on WhatsApp</span>
          </a>
          <p className="mt-2.5 text-center text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
            Direct to Top Thought ({TT_INFO.phoneDisplay}) · Jaipur
          </p>
        </div>
      </div>
    </div>
  )
}
