'use client'

import React, { useState } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { CLASA_STORY_CHAPTERS } from '../clasa-data'

interface ClasaStoryProps {
  onOpenReserve: (tab?: 'table' | 'order') => void
}

export function ClasaStory({ onOpenReserve }: ClasaStoryProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = CLASA_STORY_CHAPTERS[activeIdx]

  return (
    <section
      id="story"
      className="py-20 sm:py-28"
      style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--cc-gold)' }}
            >
              <Clock className="h-3.5 w-3.5" />
              One Courtyard · Three Chapters
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              From 10 AM sunlight to
              <br />
              <span style={{ color: 'var(--cc-gold)' }}>11 PM fairy lights.</span>
            </h2>
          </div>

          <div
            className="inline-flex self-start rounded-full border p-1 md:self-auto"
            style={{
              borderColor: 'var(--cc-border-strong)',
              backgroundColor: 'var(--cc-surface)',
            }}
          >
            {CLASA_STORY_CHAPTERS.map((chap, idx) => {
              const isSelected = idx === activeIdx
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="rounded-full px-4 py-2 text-xs font-bold transition-colors sm:px-5"
                  style={{
                    backgroundColor: isSelected ? 'var(--cc-cta-bg)' : 'transparent',
                    color: isSelected ? 'var(--cc-cta-fg)' : 'var(--cc-ink-muted)',
                  }}
                >
                  {chap.time}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Magazine Split: Visual Pair LEFT, Editorial Chapters RIGHT (ZERO overlapping badges) */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Primary Photo + Dedicated Caption Strip Below */}
          <div className="space-y-4 lg:col-span-7">
            <div
              className="overflow-hidden rounded-[2rem] border"
              style={{ borderColor: 'var(--cc-border)' }}
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#141311]">
                <img
                  key={active.heroImage}
                  src={active.heroImage}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                style={{ backgroundColor: 'var(--cc-surface)' }}
              >
                <div className="min-w-0">
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: 'var(--cc-gold)' }}
                  >
                    {active.period}
                  </p>
                  <p className="mt-1 text-base font-bold sm:text-lg">{active.subtitle}</p>
                </div>

                <div
                  className="flex shrink-0 items-center gap-3 rounded-2xl border p-2.5"
                  style={{
                    borderColor: 'var(--cc-border)',
                    backgroundColor: 'var(--cc-bg)',
                  }}
                >
                  <img
                    key={active.detailImage}
                    src={active.detailImage}
                    alt={active.detailCaption}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="pr-2">
                    <p
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--cc-gold)' }}
                    >
                      At This Hour
                    </p>
                    <p className="text-xs font-bold">{active.detailCaption}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hairline Architectural Chapter List */}
          <div className="divide-y lg:col-span-5" style={{ borderColor: 'var(--cc-border)' }}>
            {CLASA_STORY_CHAPTERS.map((chap, idx) => {
              const isSelected = idx === activeIdx
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="w-full py-6 text-left transition-opacity first:pt-2"
                  style={{
                    borderColor: 'var(--cc-border)',
                    opacity: isSelected ? 1 : 0.58,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className="text-xs font-bold uppercase tracking-[0.2em]"
                      style={{ color: 'var(--cc-gold)' }}
                    >
                      0{idx + 1} · {chap.time}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--cc-ink-muted)' }}>
                      {chap.period.split('·')[1]?.trim()}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {chap.title}
                  </h3>

                  {isSelected && (
                    <div className="mt-3 space-y-4">
                      <p
                        className="text-xs leading-relaxed sm:text-sm"
                        style={{ color: 'var(--cc-ink-muted)' }}
                      >
                        {chap.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {chap.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                            style={{
                              borderColor: 'var(--cc-border-strong)',
                              backgroundColor: 'var(--cc-surface)',
                            }}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              )
            })}

            <div className="pt-6" style={{ borderColor: 'var(--cc-border)' }}>
              <button
                type="button"
                onClick={() => onOpenReserve('table')}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: 'var(--cc-cta-bg)',
                  color: 'var(--cc-cta-fg)',
                }}
              >
                Reserve a {active.time} Table
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
