'use client'

import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Globe2, ArrowUpRight, Languages } from 'lucide-react'
import { CLINICIANS, type ClinicianProfile } from '../karma-data'
import { useKarmaA11y } from './karma-a11y-context'

interface KarmaTeamGridProps {
  onBookWithClinician: (clinician: ClinicianProfile) => void
}

const FILTERS = [
  'All',
  'Queer & Trans Affirmative',
  'Couples',
  'Psychiatry',
  'Child & Play',
  'In-Person (Vasant Vihar)',
  'Online',
]

export function KarmaTeamGrid({ onBookWithClinician }: KarmaTeamGridProps) {
  const [activeFilter, setActiveFilter] = useState('All')
  const { reduceMotion } = useKarmaA11y()

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return CLINICIANS
    return CLINICIANS.filter((c) => c.filterTags.includes(activeFilter))
  }, [activeFilter])

  return (
    <section
      id="team"
      className="border-b py-20 sm:py-28"
      style={{ borderColor: 'var(--kc-border)', backgroundColor: 'var(--kc-bg)' }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--kc-plum)' }}>
              People, not profiles
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Meet the clinicians holding space with you.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
            Filter by specialty or format. Every clinician lists their pronouns and what they are
            actually like in the room.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter clinicians">
          {FILTERS.map((f) => {
            const active = activeFilter === f
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(f)}
                className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--kc-ink)' : 'var(--kc-border-strong)',
                  backgroundColor: active ? 'var(--kc-ink)' : 'var(--kc-surface)',
                  color: active ? 'var(--kc-bg)' : 'var(--kc-ink)',
                }}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* People Cards */}
        <motion.div layout={!reduceMotion} className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((person) => {
              const shortName = person.name.startsWith('Dr.')
                ? person.name.split(' ').slice(0, 2).join(' ')
                : person.name.split(' ')[0]

              return (
                <motion.article
                  key={person.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.32 }}
                  className="group flex flex-col justify-between rounded-3xl border p-7 transition-colors hover:border-[#6B4CE6]"
                  style={{
                    borderColor: 'var(--kc-border-strong)',
                    backgroundColor: 'var(--kc-surface)',
                  }}
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div
                        aria-hidden="true"
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold tracking-wide text-[#231F30]"
                        style={{ backgroundColor: person.tint }}
                      >
                        {person.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                            {person.name}
                          </h3>
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                            style={{ backgroundColor: 'var(--kc-plum-soft)', color: 'var(--kc-plum)' }}
                          >
                            {person.pronouns}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--kc-sage)' }}>
                          {person.role}
                        </p>
                        <p className="mt-0.5 text-xs" style={{ color: 'var(--kc-ink-muted)' }}>
                          {person.credentials} · {person.experience}
                        </p>
                      </div>
                    </div>

                    {/* "What I'm like in the room" pull-quote */}
                    <div
                      className="mt-5 rounded-2xl border-l-2 px-4 py-3 text-xs leading-relaxed sm:text-sm"
                      style={{
                        borderColor: 'var(--kc-plum)',
                        backgroundColor: 'var(--kc-bg)',
                        color: 'var(--kc-ink)',
                      }}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--kc-plum)' }}>
                        In the room
                      </span>
                      <span className="mt-1 block">{person.inTheRoom}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {person.specialties.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border px-3 py-1 text-[11px] font-medium"
                          style={{ borderColor: 'var(--kc-border)', color: 'var(--kc-ink-muted)' }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
                    style={{ borderColor: 'var(--kc-border)' }}
                  >
                    <div className="space-y-1 text-xs" style={{ color: 'var(--kc-ink-muted)' }}>
                      <p className="flex items-center gap-1.5">
                        <Languages className="h-3.5 w-3.5" style={{ color: 'var(--kc-plum)' }} />
                        {person.languages.join(', ')}
                      </p>
                      <p className="flex items-center gap-1.5">
                        {person.modes.includes('In-Person (Vasant Vihar)') ? (
                          <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--kc-plum)' }} />
                        ) : (
                          <Globe2 className="h-3.5 w-3.5" style={{ color: 'var(--kc-plum)' }} />
                        )}
                        {person.modes.join(' · ')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookWithClinician(person)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
                      style={{ backgroundColor: 'var(--kc-plum)' }}
                    >
                      Book with {shortName}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
