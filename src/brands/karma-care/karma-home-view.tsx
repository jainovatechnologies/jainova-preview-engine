'use client'

import React, { useState } from 'react'
import { KarmaA11yProvider, useKarmaA11y } from './components/karma-a11y-context'
import { KarmaHeader } from './components/karma-header'
import { KarmaHero } from './components/karma-hero'
import { KarmaManifesto } from './components/karma-manifesto'
import { KarmaServicesPin } from './components/karma-services-pin'
import { KarmaTeamGrid } from './components/karma-team-grid'
import { KarmaHappeningsSnippets } from './components/karma-happenings-snippets'
import { KarmaBookingFlow } from './components/karma-booking-flow'
import { KarmaFooter } from './components/karma-footer'
import type { ClinicianProfile } from './karma-data'

interface KarmaHomeViewProps {
  brandQuery?: string | null
  standaloneBooking?: boolean
}

/**
 * 90% Calm Warm Oat / Stone Neutrals (#F4EEE6 & #FAF7F2)
 * Brand Violet (#6B4CE6) & Coral (#D94B2B) used ONLY as precious accents — never loud section fills.
 */
function getKarmaTokens(colorMode: 'light' | 'dark', highContrast: boolean): React.CSSProperties {
  if (colorMode === 'dark') {
    return {
      '--kc-bg': highContrast ? '#09070D' : '#14101B',
      '--kc-surface': highContrast ? '#120E19' : '#1D1827',
      '--kc-ink': '#F4EEE6',
      '--kc-ink-muted': highContrast ? '#EAE3F2' : '#BEB5CC',
      '--kc-plum': '#9E86F5',
      '--kc-plum-soft': 'rgba(158, 134, 245, 0.16)',
      '--kc-sage': '#7AC4B0',
      '--kc-sage-soft': 'rgba(122, 196, 176, 0.14)',
      '--kc-terracotta': '#EB7F63',
      '--kc-border': highContrast ? '#7C6B96' : '#2E263D',
      '--kc-border-strong': highContrast ? '#B8A5D4' : '#453A5C',
      '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
    } as React.CSSProperties
  }

  return {
    '--kc-bg': highContrast ? '#FFFFFF' : '#F4EEE6',
    '--kc-surface': highContrast ? '#FFFFFF' : '#FAF7F2',
    '--kc-ink': highContrast ? '#0B090F' : '#1E1A26',
    '--kc-ink-muted': highContrast ? '#1E1A26' : '#575063',
    '--kc-plum': '#6B4CE6',
    '--kc-plum-soft': 'rgba(107, 76, 230, 0.10)',
    '--kc-sage': '#2C6B5C',
    '--kc-sage-soft': 'rgba(44, 107, 92, 0.10)',
    '--kc-terracotta': '#D94B2B',
    '--kc-border': highContrast ? '#6B4CE6' : '#E3DAD0',
    '--kc-border-strong': highContrast ? '#1E1A26' : '#CEC3B6',
    '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
  } as React.CSSProperties
}

function KarmaHomeInner({ brandQuery, standaloneBooking = false }: KarmaHomeViewProps) {
  const { colorMode, highContrast, textScale, reduceMotion } = useKarmaA11y()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingService, setBookingService] = useState<string | undefined>(undefined)
  const [bookingClinician, setBookingClinician] = useState<string | undefined>(undefined)
  const [bookingSliding, setBookingSliding] = useState(false)

  const openBooking = (opts?: { service?: string; clinician?: string; sliding?: boolean }) => {
    setBookingService(opts?.service)
    setBookingClinician(opts?.clinician)
    setBookingSliding(Boolean(opts?.sliding))
    setBookingOpen(true)
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${reduceMotion ? 'kc-motion-off' : ''}`}
      style={{
        ...getKarmaTokens(colorMode, highContrast),
        backgroundColor: 'var(--kc-bg)',
        color: 'var(--kc-ink)',
        fontFamily: 'var(--font-jakarta), system-ui, sans-serif',
        fontSize: `${textScale * 100}%`,
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#6B4CE6] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <KarmaHeader
        brandQuery={brandQuery}
        onOpenBooking={(srv) => openBooking({ service: srv })}
      />

      <main id="main-content">
        {standaloneBooking ? (
          <div className="px-4 pt-28 pb-12 sm:px-8">
            <KarmaBookingFlow isStandalonePage />
          </div>
        ) : (
          <>
            {/* 1. Unexpected Heart-Window Editorial Hero + GSAP Scroll Ink-Ripple Bloom */}
            <KarmaHero onOpenBooking={(srv) => openBooking({ service: srv })} />

            {/* 2. GSAP Scrubbed Word-by-Word Manifesto + Scroll-Velocity Skewed Ribbon */}
            <KarmaManifesto />

            {/* 3. Services We Provide + First Session Timeline + GSAP Stacked Values Deck */}
            <KarmaServicesPin
              onSelectPathForBooking={(serviceTitle) => openBooking({ service: serviceTitle })}
            />

            {/* 4. People, Not Profiles — Affirming Team with Pronouns & "In the Room" Quotes */}
            <KarmaTeamGrid
              onBookWithClinician={(c: ClinicianProfile) =>
                openBooking({ clinician: `${c.name} (${c.pronouns})` })
              }
            />

            {/* 5–8. Pay-What-Works Sliding Scale Slider + Free Worksheet + Horizontal Events + Snippets + 3D Testimonials + Write to Us & Crisis Band */}
            <KarmaHappeningsSnippets onOpenBooking={(opts) => openBooking(opts)} />
          </>
        )}
      </main>

      <KarmaFooter />

      {!standaloneBooking && (
        <KarmaBookingFlow
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialService={bookingService}
          initialClinician={bookingClinician}
          initialSlidingScale={bookingSliding}
        />
      )}
    </div>
  )
}

export function KarmaHomeView(props: KarmaHomeViewProps) {
  return (
    <KarmaA11yProvider>
      <KarmaHomeInner {...props} />
    </KarmaA11yProvider>
  )
}
