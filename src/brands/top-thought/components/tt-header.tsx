'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { TT_INFO } from '../tt-data'
import { useTTTheme } from './tt-theme-context'

interface TTHeaderProps {
  brandQuery?: string | null
  onOpenAudit: (presetService?: string) => void
}

const NAV = [
  { href: '#reels', label: 'Showreel' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#reviews', label: 'Clients' },
  { href: '#contact', label: 'Contact' },
]

export function TTHeader({ brandQuery, onOpenAudit }: TTHeaderProps) {
  const { mode, toggleMode, setLocked } = useTTTheme()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showMobileBar, setShowMobileBar] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 36)
      setShowMobileBar(y > 420)
      if (y > 240 && y > lastY.current + 6) setHidden(true)
      else if (y < lastY.current - 6) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setLocked(mobileOpen)
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen, setLocked])

  const homeHref = brandQuery ? `/?brand=${encodeURIComponent(brandQuery)}` : '/'

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-out"
        style={{ transform: hidden && !mobileOpen ? 'translateY(-110%)' : 'translateY(0)' }}
      >
        <div
          className="transition-all duration-300"
          style={{
            backgroundColor: solid
              ? mode === 'light'
                ? 'rgba(248, 247, 244, 0.9)'
                : 'rgba(10, 10, 12, 0.88)'
              : 'transparent',
            backdropFilter: solid ? 'blur(14px) saturate(1.25)' : 'none',
            borderBottom: solid ? '1px solid var(--tt-border)' : '1px solid transparent',
            color: 'var(--tt-ink)',
          }}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
                style={{ color: 'var(--tt-ink)' }}
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link href={homeHref} className="flex items-center gap-2.5" aria-label="Top Thought home">
                <img
                  src="/images/top-thought/logo.jpg"
                  alt="Top Thought Logo"
                  className="h-9 w-9 rounded-full border border-black/10 object-cover sm:h-10 sm:w-10"
                />
                <div className="leading-none">
                  <span className="block text-sm font-extrabold tracking-[0.06em] sm:text-base">
                    TOP THOUGHT
                  </span>
                  <span
                    className="block text-[9px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: 'var(--tt-gold)' }}
                  >
                    Digital Agency · Jaipur
                  </span>
                </div>
              </Link>
            </div>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.16em] lg:flex"
            >
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="group relative py-1 transition-opacity hover:opacity-100"
                  style={{ opacity: 0.8 }}
                >
                  {n.label}
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: 'var(--tt-gold)' }}
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleMode}
                aria-label={mode === 'light' ? 'Switch to Studio Dark Mode' : 'Switch to Light Mode'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: 'var(--tt-border-strong)',
                  backgroundColor: 'var(--tt-surface)',
                  color: 'var(--tt-ink)',
                }}
              >
                {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#E0B454]" />}
              </button>

              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs font-bold transition-transform hover:scale-[1.03] sm:px-5"
                style={{
                  backgroundColor: 'var(--tt-cta-bg)',
                  color: 'var(--tt-cta-fg)',
                }}
              >
                <span className="sm:hidden">Free Audit</span>
                <span className="hidden sm:inline">Book Brand Audit</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            data-lenis-prevent
            className="flex h-full w-[84%] max-w-sm flex-col overflow-y-auto overscroll-contain p-6 shadow-2xl"
            style={{ backgroundColor: 'var(--tt-bg)', color: 'var(--tt-ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--tt-border)' }}>
              <div className="flex items-center gap-2.5">
                <img src="/images/top-thought/logo.jpg" alt="Top Thought" className="h-8 w-8 rounded-full object-cover" />
                <span className="text-sm font-extrabold tracking-[0.06em]">TOP THOUGHT</span>
              </div>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b py-3.5 text-xl font-bold tracking-tight"
                  style={{ borderColor: 'var(--tt-border)' }}
                >
                  {n.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleMode}
              className="mt-5 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold"
              style={{ borderColor: 'var(--tt-border-strong)', backgroundColor: 'var(--tt-surface)' }}
            >
              <span>{mode === 'light' ? 'Switch to Studio Dark Mode' : 'Switch to Light Mode'}</span>
              {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#E0B454]" />}
            </button>

            <div
              className="mt-auto space-y-2 border-t pt-5 text-xs"
              style={{ borderColor: 'var(--tt-border)', color: 'var(--tt-ink-muted)' }}
            >
              <p className="font-bold" style={{ color: 'var(--tt-gold)' }}>
                {TT_INFO.tagline}
              </p>
              <p>{TT_INFO.city}</p>
              <a href={`tel:${TT_INFO.phoneRaw}`} className="block font-bold" style={{ color: 'var(--tt-ink)' }}>
                {TT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom CTA */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden"
        style={{
          borderColor: 'var(--tt-border)',
          backgroundColor: mode === 'light' ? 'rgba(248,247,244,0.94)' : 'rgba(10,10,12,0.94)',
          color: 'var(--tt-ink)',
          transform: showMobileBar ? 'translateY(0)' : 'translateY(110%)',
        }}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold" style={{ color: 'var(--tt-gold)' }}>
            TOP THOUGHT · Jaipur
          </p>
          <p className="truncate text-[11px]" style={{ color: 'var(--tt-ink-muted)' }}>
            Reels · Ads · Branding · Web &amp; SEO
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenAudit()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold"
          style={{ backgroundColor: 'var(--tt-cta-bg)', color: 'var(--tt-cta-fg)' }}
        >
          Free Audit
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  )
}
