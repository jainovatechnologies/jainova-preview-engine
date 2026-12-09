'use client'

import React, { useEffect, useState } from 'react'
import { Clock, GraduationCap, Sparkles, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { AVIDAY_INFO, AVIDAY_PROGRAMS } from '../aviday-data'
import { useAvidayTheme } from './aviday-theme-context'

interface AvidayDemoDrawerProps {
  open: boolean
  initialTrack?: string
  onClose: () => void
}

const BATCHES = ['Morning (9 AM – 12 PM)', 'Afternoon (1 PM – 4 PM)', 'Evening (5 PM – 8 PM)']
const LEVELS = ['Complete Beginner', 'College Student', 'Creator / Freelancer', 'Career Switch']

export function AvidayDemoDrawer({ open, initialTrack, onClose }: AvidayDemoDrawerProps) {
  const { setLocked } = useAvidayTheme()
  const [studentName, setStudentName] = useState('')
  const [track, setTrack] = useState(initialTrack || AVIDAY_PROGRAMS[0].title)
  const [batch, setBatch] = useState(BATCHES[2])
  const [level, setLevel] = useState(LEVELS[0])

  useEffect(() => {
    if (initialTrack) setTrack(initialTrack)
  }, [initialTrack, open])

  // Strict scroll lock: prevents background scrolling and eliminates double scrollbars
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
    'Hi Aviday Institute! I would like to book my FREE 3-Day Demo Class:',
    `• Name: ${studentName.trim() || 'Prospective Student'}`,
    `• Course Track: ${track}`,
    `• Preferred Batch: ${batch}`,
    `• Current Level: ${level}`,
  ].join('\n')

  const waUrl = buildWhatsAppUrl(AVIDAY_INFO.phoneRaw, msg)

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Book Free 3-Day Demo Class at Aviday Institute"
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{ backgroundColor: 'var(--av-bg)', color: 'var(--av-ink)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--av-border)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--av-accent)' }}>
              Zero Fee · 100% Practical
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold">Book Free 3-Day Demo</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--av-border-strong)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Single Isolated Scroll Container */}
        <div data-lenis-prevent className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5">
          <div>
            <label htmlFor="av-student-name" className="block text-xs font-bold" style={{ color: 'var(--av-ink-muted)' }}>
              Your Name
            </label>
            <input
              id="av-student-name"
              name="studentName"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Rohan / Ananya"
              className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: 'var(--av-border-strong)',
                backgroundColor: 'var(--av-surface)',
                color: 'var(--av-ink)',
              }}
            />
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--av-ink-muted)' }}>
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
              Choose Your Track
            </p>
            <div className="mt-2 space-y-2">
              {AVIDAY_PROGRAMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setTrack(p.title)}
                  className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors"
                  style={{
                    borderColor: track === p.title ? 'var(--av-accent)' : 'var(--av-border)',
                    backgroundColor: track === p.title ? 'var(--av-accent-soft)' : 'var(--av-surface)',
                    color: track === p.title ? 'var(--av-accent)' : 'var(--av-ink)',
                  }}
                >
                  <span>{p.title}</span>
                  <span className="text-[10px] opacity-70">{p.duration.split('·')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--av-ink-muted)' }}>
              <Clock className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
              Preferred Batch Timing
            </p>
            <div className="mt-2 space-y-2">
              {BATCHES.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBatch(b)}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors"
                  style={{
                    borderColor: batch === b ? 'var(--av-accent)' : 'var(--av-border)',
                    backgroundColor: batch === b ? 'var(--av-accent-soft)' : 'var(--av-surface)',
                    color: batch === b ? 'var(--av-accent)' : 'var(--av-ink)',
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--av-ink-muted)' }}>
              <GraduationCap className="h-3.5 w-3.5" style={{ color: 'var(--av-accent)' }} />
              Your Background
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLevel(l)}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
                  style={{
                    borderColor: level === l ? 'var(--av-accent)' : 'var(--av-border)',
                    backgroundColor: level === l ? 'var(--av-accent-soft)' : 'var(--av-surface)',
                    color: level === l ? 'var(--av-accent)' : 'var(--av-ink)',
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className="shrink-0 border-t p-5"
          style={{ borderColor: 'var(--av-border)', backgroundColor: 'var(--av-surface)' }}
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-sm font-bold transition-opacity hover:opacity-95"
            style={{ backgroundColor: 'var(--av-cta-bg)', color: 'var(--av-cta-fg)' }}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Confirm Demo Seat on WhatsApp</span>
          </a>
          <p className="mt-2.5 text-center text-[11px]" style={{ color: 'var(--av-ink-muted)' }}>
            Direct to Aviday Admissions ({AVIDAY_INFO.phoneDisplay}) · Vaishali Nagar
          </p>
        </div>
      </div>
    </div>
  )
}
