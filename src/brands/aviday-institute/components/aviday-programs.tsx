'use client'

import React, { useState } from 'react'
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'
import { AVIDAY_PROGRAMS } from '../aviday-data'

interface AvidayProgramsProps {
  onOpenDemo: (presetTrack?: string) => void
}

export function AvidayPrograms({ onOpenDemo }: AvidayProgramsProps) {
  const [activeId, setActiveId] = useState(AVIDAY_PROGRAMS[0].id)
  const active = AVIDAY_PROGRAMS.find((p) => p.id === activeId) ?? AVIDAY_PROGRAMS[0]

  return (
    <section
      id="programs"
      className="border-y py-20 sm:py-28"
      style={{
        borderColor: 'var(--av-border)',
        backgroundColor: 'var(--av-surface-alt)',
        color: 'var(--av-ink)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--av-accent)' }}
            >
              <Layers className="h-3.5 w-3.5" />
              Industry-Ready Tracks
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Learn the exact tools
              <br />
              <span style={{ color: 'var(--av-accent)' }}>agencies &amp; studios hire for.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--av-ink-muted)' }}>
            Every batch starts with a <strong>Free 3-Day Practical Demo</strong> — sit in our Vaishali
            Nagar lab, meet Kshitij Sir, and test the workflow before enrolling.
          </p>
        </div>

        {/* Desktop: Detail Card LEFT (lg:order-1), 01-05 Track Selector RIGHT (lg:order-2) */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Track Selector List (Top on mobile, RIGHT on desktop) */}
          <div className="order-1 divide-y lg:order-2 lg:col-span-5" style={{ borderColor: 'var(--av-border)' }}>
            {AVIDAY_PROGRAMS.map((prog) => {
              const isSelected = prog.id === active.id
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setActiveId(prog.id)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-all"
                  style={{ borderColor: 'var(--av-border)' }}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-xs font-extrabold tracking-widest"
                      style={{ color: isSelected ? 'var(--av-accent)' : 'var(--av-ink-muted)' }}
                    >
                      {prog.number}
                    </span>
                    <div>
                      <p
                        className="text-lg font-extrabold tracking-tight transition-colors sm:text-xl"
                        style={{ color: isSelected ? 'var(--av-ink)' : 'var(--av-ink-muted)' }}
                      >
                        {prog.title}
                      </p>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--av-ink-muted)' }}>
                        {prog.duration} · {prog.level}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform"
                    style={{
                      color: isSelected ? 'var(--av-accent)' : 'var(--av-ink-muted)',
                      transform: isSelected ? 'translateX(4px)' : 'translateX(0)',
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* Active Track Deep-Dive Card (Below on mobile, LEFT on desktop) */}
          <div
            className="order-2 overflow-hidden rounded-[2rem] border shadow-sm lg:order-1 lg:col-span-7"
            style={{
              borderColor: 'var(--av-border-strong)',
              backgroundColor: 'var(--av-surface)',
            }}
          >
            <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#111116]">
              <img
                key={active.image}
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 40%, rgba(11,11,16,0.82) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {active.duration}
                </span>
                <span className="text-xs font-semibold text-white/90">{active.level}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{active.title}</h3>
              <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--av-accent)' }}>
                {active.tagline}
              </p>
              <p className="mt-3 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--av-ink-muted)' }}>
                {active.description}
              </p>

              {/* Software Stack Badges */}
              <div className="mt-6">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--av-ink-muted)' }}
                >
                  Software &amp; Skills You Master
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {active.tools.map((t) => (
                    <div
                      key={t.name}
                      className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold"
                      style={{
                        borderColor: 'var(--av-border)',
                        backgroundColor: 'var(--av-bg)',
                      }}
                    >
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-black text-white"
                        style={{ backgroundColor: t.color }}
                      >
                        {t.code}
                      </span>
                      <span>{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Outcomes */}
              <div
                className="mt-6 rounded-2xl border p-4 sm:p-5"
                style={{ borderColor: 'var(--av-border)', backgroundColor: 'var(--av-bg)' }}
              >
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--av-accent)' }}
                >
                  What You Graduate With
                </p>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm">
                  {active.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--av-accent)' }}
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDemo(active.title)}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--av-cta-bg)',
                    color: 'var(--av-cta-fg)',
                  }}
                >
                  Book Free 3-Day Demo for {active.shortTitle}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
