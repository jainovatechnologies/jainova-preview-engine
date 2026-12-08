'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, MapPin, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react'
import { CARE_PATHWAYS } from '../karma-data'
import { useKarmaA11y } from './karma-a11y-context'

interface KarmaCareMatcherProps {
  onSelectPathForBooking: (serviceTitle: string) => void
}

export function KarmaCareMatcher({ onSelectPathForBooking }: KarmaCareMatcherProps) {
  const [activeId, setActiveId] = useState(CARE_PATHWAYS[0].id)
  const { reduceMotion } = useKarmaA11y()

  const active = CARE_PATHWAYS.find((p) => p.id === activeId) ?? CARE_PATHWAYS[0]

  return (
    <section
      id="care-paths"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p
          className="text-xs font-bold uppercase tracking-[0.18em]"
          style={{ color: 'var(--kc-terracotta)' }}
        >
          Find Your Care Path
        </p>
          <h2
            className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight"
            style={{ color: 'var(--kc-ink)' }}
          >
            Services We Provide
          </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
          Not sure where to start? Choose what feels closest to what you&apos;re navigating — we&apos;ll
          walk you through what your first session looks like.
        </p>
      </div>

      {/* Interactive layoutId Pathway Selector */}
      <div
        role="tablist"
        aria-label="Care pathways"
        className="mt-8 flex flex-wrap gap-2"
      >
        {CARE_PATHWAYS.map((path) => {
          const isSelected = path.id === activeId
          return (
            <button
              key={path.id}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setActiveId(path.id)}
              className="relative rounded-full border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: isSelected ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                color: isSelected ? '#FAF7F2' : 'var(--kc-ink)',
              }}
            >
              {isSelected && (
                <motion.span
                  layoutId="karma-care-path-pill"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 30 }}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'var(--kc-plum)' }}
                />
              )}
              <span className="relative z-10">{path.tabLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Active Pathway Sanctuary Card */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 rounded-3xl border p-6 sm:p-10 lg:grid-cols-12"
            style={{
              borderColor: 'var(--kc-border-strong)',
              backgroundColor: 'var(--kc-surface)',
            }}
          >
            {/* Left Description */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap gap-2">
                {active.affirmations.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--kc-plum-soft)',
                      color: 'var(--kc-plum)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3
                className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] leading-snug"
                style={{ color: 'var(--kc-ink)' }}
              >
                {active.title}
              </h3>

              <p className="mt-2 text-sm font-medium italic" style={{ color: 'var(--kc-sage)' }}>
                {active.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
                {active.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium" style={{ color: 'var(--kc-ink)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                  {active.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                  {active.modeLabel}
                </span>
              </div>
            </div>

            {/* Right: What to Expect in Your First 50-Min Session */}
            <div
              className="flex flex-col justify-between rounded-2xl border p-6 lg:col-span-6"
              style={{
                borderColor: 'var(--kc-border)',
                backgroundColor: 'var(--kc-bg)',
              }}
            >
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--kc-sage)' }}
                >
                  What to expect in your first session
                </p>
                <ul className="mt-4 space-y-3">
                  {active.firstSessionExpect.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--kc-ink)' }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--kc-sage)' }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--kc-border)' }}>
                <p className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--kc-ink-muted)' }}>
                  <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--kc-plum)' }} />
                  100% confidential · Sliding scale financial support available upon request
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPathForBooking(active.title)}
                  className="mt-4 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--kc-plum)',
                    color: '#FAF7F2',
                  }}
                >
                  Book {active.tabLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
