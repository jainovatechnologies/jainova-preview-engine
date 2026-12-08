'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Accessibility, Moon, Sun, Menu, X, ArrowUpRight, RotateCcw, LifeBuoy } from 'lucide-react'
import { useKarmaA11y } from './karma-a11y-context'

interface KarmaHeaderProps {
  brandQuery?: string | null
  onOpenBooking: (presetService?: string) => void
}

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'Our Team' },
  { href: '#sliding-scale', label: 'Sliding Scale' },
  { href: '#events', label: 'Events' },
  { href: '#faq', label: 'FAQ' },
]

export function KarmaHeader({ brandQuery, onOpenBooking }: KarmaHeaderProps) {
  const {
    colorMode,
    toggleColorMode,
    textScale,
    increaseText,
    decreaseText,
    highContrast,
    toggleHighContrast,
    reduceMotion,
    toggleReduceMotion,
    resetA11y,
  } = useKarmaA11y()

  const [a11yOpen, setA11yOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [showMobileBar, setShowMobileBar] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setShowMobileBar(y > 380)
      // hide on scroll down, reveal on scroll up (never hide near the top or while menus are open)
      if (y > 220 && y > lastY.current + 6) setHidden(true)
      else if (y < lastY.current - 6) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const homeHref = brandQuery ? `/?brand=${encodeURIComponent(brandQuery)}` : '/'
  const forceVisible = a11yOpen || mobileOpen

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-out"
        style={{
          transform: hidden && !forceVisible ? 'translateY(-110%)' : 'translateY(0)',
        }}
      >
        <div
          className="transition-all duration-500"
          style={{
            backgroundColor: solid
              ? colorMode === 'dark'
                ? 'rgba(20, 16, 27, 0.82)'
                : 'rgba(244, 238, 230, 0.82)'
              : 'transparent',
            backdropFilter: solid ? 'blur(16px) saturate(1.3)' : 'none',
            borderBottom: solid ? '1px solid var(--kc-border)' : '1px solid transparent',
            color: 'var(--kc-ink)',
          }}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
            {/* Logo (real Karma Care artwork) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
                style={{ color: 'var(--kc-ink)' }}
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link href={homeHref} className="block rounded-lg" aria-label="Karma Care home">
                <img
                  src="/images/karma-care/logo.png"
                  alt="Karma Care"
                  className="h-9 w-auto object-contain sm:h-11"
                />
              </Link>
            </div>

            {/* Nav */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-8 text-[13px] font-semibold lg:flex"
            >
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="group relative py-1 transition-opacity hover:opacity-100"
                  style={{ opacity: 0.85 }}
                >
                  {n.label}
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: 'var(--kc-plum)' }}
                  />
                </a>
              ))}
            </nav>

            {/* Utilities */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href="#crisis"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-100 xl:inline-flex"
                style={{ color: 'var(--kc-terracotta)', opacity: 0.95 }}
              >
                <LifeBuoy className="h-3.5 w-3.5" />
                Need support now?
              </a>

              <button
                type="button"
                onClick={() => setA11yOpen((o) => !o)}
                aria-expanded={a11yOpen}
                aria-label="Accessibility preferences"
                title="Accessibility: text size, high contrast, reduce motion"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: a11yOpen ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                  backgroundColor: a11yOpen ? 'var(--kc-plum-soft)' : 'transparent',
                  color: 'var(--kc-ink)',
                }}
              >
                <Accessibility className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleColorMode}
                aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className="hidden h-10 w-10 items-center justify-center rounded-full border transition-colors sm:inline-flex"
                style={{ borderColor: 'var(--kc-border-strong)', color: 'var(--kc-ink)' }}
              >
                {colorMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.03] sm:px-5 sm:text-[13px]"
                style={{ backgroundColor: 'var(--kc-plum)' }}
              >
                Book a session
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Built-in accessibility bar */}
          {a11yOpen && (
            <div
              role="region"
              aria-label="Accessibility controls"
              className="border-t px-4 py-3"
              style={{
                borderColor: 'var(--kc-border)',
                backgroundColor: 'var(--kc-surface)',
                color: 'var(--kc-ink)',
              }}
            >
              <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-bold">Accessibility</span>
                  <div
                    className="inline-flex items-center gap-1 rounded-full border px-2 py-1"
                    style={{ borderColor: 'var(--kc-border-strong)' }}
                  >
                    <button type="button" onClick={decreaseText} aria-label="Decrease text size" className="rounded-full px-2 py-0.5 font-bold">
                      A-
                    </button>
                    <span className="px-1.5 text-[11px] opacity-70">{Math.round(textScale * 100)}%</span>
                    <button type="button" onClick={increaseText} aria-label="Increase text size" className="rounded-full px-2 py-0.5 font-bold">
                      A+
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={toggleHighContrast}
                    aria-pressed={highContrast}
                    className="rounded-full border px-3 py-1.5 font-semibold"
                    style={{
                      borderColor: highContrast ? 'var(--kc-plum)' : 'var(--kc-border-strong)',
                      backgroundColor: highContrast ? 'var(--kc-plum)' : 'transparent',
                      color: highContrast ? '#fff' : 'var(--kc-ink)',
                    }}
                  >
                    High contrast {highContrast ? 'on' : 'off'}
                  </button>
                  <button
                    type="button"
                    onClick={toggleReduceMotion}
                    aria-pressed={reduceMotion}
                    className="rounded-full border px-3 py-1.5 font-semibold"
                    style={{
                      borderColor: reduceMotion ? 'var(--kc-sage)' : 'var(--kc-border-strong)',
                      backgroundColor: reduceMotion ? 'var(--kc-sage)' : 'transparent',
                      color: reduceMotion ? '#fff' : 'var(--kc-ink)',
                    }}
                  >
                    Reduce motion {reduceMotion ? 'on' : 'off'}
                  </button>
                </div>
                <button type="button" onClick={resetA11y} className="inline-flex items-center gap-1 font-medium underline underline-offset-4">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-xs lg:hidden" onClick={() => setMobileOpen(false)}>
          <div
            className="flex h-full w-[82%] max-w-sm flex-col p-6 shadow-2xl"
            style={{ backgroundColor: 'var(--kc-bg)', color: 'var(--kc-ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--kc-border)' }}>
              <img src="/images/karma-care/logo.png" alt="Karma Care" className="h-9 w-auto" />
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col text-2xl font-bold tracking-tight">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b py-3.5"
                  style={{ borderColor: 'var(--kc-border)' }}
                >
                  {n.label}
                </a>
              ))}
              <a
                href="#crisis"
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-lg"
                style={{ color: 'var(--kc-terracotta)' }}
              >
                Need support now?
              </a>
            </nav>
            <button
              type="button"
              onClick={toggleColorMode}
              className="mt-4 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold"
              style={{ borderColor: 'var(--kc-border-strong)', backgroundColor: 'var(--kc-surface)' }}
            >
              <span>{colorMode === 'light' ? 'Dark mode' : 'Light mode'}</span>
              {colorMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <div className="mt-auto border-t pt-4 text-xs leading-relaxed" style={{ borderColor: 'var(--kc-border)', color: 'var(--kc-ink-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--kc-ink)' }}>F7/7, Block F, Vasant Vihar, New Delhi</p>
              <p className="mt-1">+91 98214 77730 · admin@karmacare.in</p>
            </div>
          </div>
        </div>
      )}

      {/* Sticky mobile booking bar (appears cleanly after hero on mobile only) */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden"
        style={{
          borderColor: 'var(--kc-border)',
          backgroundColor: colorMode === 'dark' ? 'rgba(20,16,27,0.92)' : 'rgba(244,238,230,0.94)',
          color: 'var(--kc-ink)',
          transform: showMobileBar ? 'translateY(0)' : 'translateY(110%)',
        }}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold leading-tight">Confidential care</p>
          <p className="text-[11px]" style={{ color: 'var(--kc-ink-muted)' }}>Online &amp; Vasant Vihar</p>
        </div>
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white"
          style={{ backgroundColor: 'var(--kc-plum)' }}
        >
          Book a session
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  )
}
