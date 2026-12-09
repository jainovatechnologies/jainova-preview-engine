'use client'

import React, { useState } from 'react'
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'
import { TT_SERVICES } from '../tt-data'

interface TTServicesProps {
  onOpenAudit: (presetService?: string) => void
}

export function TTServices({ onOpenAudit }: TTServicesProps) {
  const [activeId, setActiveId] = useState(TT_SERVICES[0].id)
  const active = TT_SERVICES.find((s) => s.id === activeId) ?? TT_SERVICES[0]

  return (
    <section
      id="services"
      className="py-20 sm:py-28"
      style={{ backgroundColor: 'var(--tt-bg)', color: 'var(--tt-ink)' }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--tt-gold)' }}
            >
              <Layers className="h-3.5 w-3.5" />
              Full-Stack Growth Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Strategy, studio &amp; ads
              <br />
              <span style={{ color: 'var(--tt-gold)' }}>under one Jaipur roof.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--tt-ink-muted)' }}>
            No juggling separate freelancers for shoots, edits, websites, and Meta ads. One dedicated
            creative &amp; performance team focused on measurable growth.
          </p>
        </div>

        {/* Desktop: Detail Card LEFT (lg:order-1), 01-05 Selector RIGHT (lg:order-2) */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Right Selector List (Top on mobile, RIGHT on desktop) */}
          <div className="order-1 divide-y lg:order-2 lg:col-span-5" style={{ borderColor: 'var(--tt-border)' }}>
            {TT_SERVICES.map((srv) => {
              const isSelected = srv.id === active.id
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setActiveId(srv.id)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-all"
                  style={{ borderColor: 'var(--tt-border)' }}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-xs font-extrabold tracking-widest"
                      style={{ color: isSelected ? 'var(--tt-gold)' : 'var(--tt-ink-muted)' }}
                    >
                      {srv.number}
                    </span>
                    <div>
                      <p
                        className="text-lg font-extrabold tracking-tight transition-colors sm:text-xl"
                        style={{ color: isSelected ? 'var(--tt-ink)' : 'var(--tt-ink-muted)' }}
                      >
                        {srv.title}
                      </p>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--tt-ink-muted)' }}>
                        {srv.metric} · {srv.metricLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform"
                    style={{
                      color: isSelected ? 'var(--tt-gold)' : 'var(--tt-ink-muted)',
                      transform: isSelected ? 'translateX(4px)' : 'translateX(0)',
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* Left Detail Card */}
          <div
            className="order-2 overflow-hidden rounded-[2rem] border shadow-sm lg:order-1 lg:col-span-7"
            style={{
              borderColor: 'var(--tt-border-strong)',
              backgroundColor: 'var(--tt-surface)',
            }}
          >
            <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#0F0F12]">
              <img
                key={active.previewPoster}
                src={active.previewPoster}
                alt={active.title}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 35%, rgba(10,10,12,0.85) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E0B454]">
                    Capability {active.number}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold">{active.shortTitle}</p>
                </div>
                <div className="rounded-2xl bg-[#0A0A0C]/75 px-3.5 py-2 text-right backdrop-blur-xs">
                  <p className="text-base font-extrabold text-[#E0B454]">{active.metric}</p>
                  <p className="text-[10px] text-white/80">{active.metricLabel}</p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{active.title}</h3>
              <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--tt-gold)' }}>
                {active.tagline}
              </p>
              <p className="mt-3 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--tt-ink-muted)' }}>
                {active.description}
              </p>

              <div
                className="mt-6 rounded-2xl border p-4 sm:p-5"
                style={{ borderColor: 'var(--tt-border)', backgroundColor: 'var(--tt-bg)' }}
              >
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--tt-gold)' }}
                >
                  What’s Included
                </p>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm">
                  {active.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--tt-gold)' }}
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenAudit(active.title)}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--tt-cta-bg)',
                    color: 'var(--tt-cta-fg)',
                  }}
                >
                  Plan Your {active.shortTitle} Growth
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
