'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BadgeCheck, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react'
import { PEHNAVA_INFO } from '../pehnava-data'
import { usePehnavaTheme } from './pehnava-theme-context'

interface PehnavaHeaderProps {
  brandQuery?: string | null
  bagCount: number
  onOpenBag: () => void
}

const NAV = [
  { href: '#shop', label: 'Shop' },
  { href: '#reels', label: 'Reels' },
  { href: '#royal', label: 'Royal Visits' },
  { href: '#stores', label: '4 Stores' },
  { href: '#reviews', label: 'Reviews' },
]

export function PehnavaHeader({ brandQuery, bagCount, onOpenBag }: PehnavaHeaderProps) {
  const { mode, toggleMode, setLocked } = usePehnavaTheme()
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
                ? 'rgba(250, 246, 240, 0.94)'
                : 'rgba(17, 13, 15, 0.92)'
              : 'transparent',
            backdropFilter: solid ? 'blur(14px) saturate(1.25)' : 'none',
            borderBottom: solid ? '1px solid var(--ph-border)' : '1px solid transparent',
            color: solid ? 'var(--ph-ink)' : '#FAF6F0',
          }}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
                style={{ color: solid ? 'var(--ph-ink)' : '#FAF6F0' }}
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link href={homeHref} className="flex items-center gap-2.5" aria-label="Pehnava Pure Ethnicity home">
                <img
                  src="/images/pehnava/logo.jpg"
                  alt="Pehnava Pure Ethnicity Peacock Logo"
                  className="h-10 w-10 rounded-full border border-white/25 bg-white object-cover shadow-xs sm:h-11 sm:w-11"
                />
                <div className="leading-none">
                  <span className="flex items-center gap-1 text-base font-extrabold tracking-tight sm:text-lg">
                    <span style={{ color: solid ? 'var(--ph-pink)' : '#F9A8D4' }}>{PEHNAVA_INFO.hindiName}</span>
                    <BadgeCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                  </span>
                  <span
                    className="block text-[9px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: solid ? 'var(--ph-ink-muted)' : 'rgba(250,246,240,0.78)' }}
                  >
                    PURE ETHNICITY · JAIPUR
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
                  style={{ opacity: 0.82 }}
                >
                  {n.label}
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ backgroundColor: 'var(--ph-pink)' }}
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleMode}
                aria-label={mode === 'light' ? 'Switch to Royal Dark Mode' : 'Switch to Sandstone Light Mode'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: solid ? 'var(--ph-border-strong)' : 'rgba(255,255,255,0.28)',
                  backgroundColor: solid ? 'var(--ph-surface)' : 'rgba(20,14,17,0.45)',
                  color: solid ? 'var(--ph-ink)' : '#FAF6F0',
                }}
              >
                {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#E3B341]" />}
              </button>

              <button
                type="button"
                onClick={onOpenBag}
                className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition-transform hover:scale-[1.03] sm:px-5"
                style={{
                  backgroundColor: solid ? 'var(--ph-cta-bg)' : '#D81B60',
                  color: solid ? 'var(--ph-cta-fg)' : '#FFFFFF',
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Bag ({bagCount})</span>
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
            style={{ backgroundColor: 'var(--ph-bg)', color: 'var(--ph-ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--ph-border)' }}>
              <div className="flex items-center gap-2.5">
                <img src="/images/pehnava/logo.jpg" alt="Pehnava" className="h-9 w-9 rounded-full bg-white object-cover" />
                <div>
                  <span className="block text-sm font-extrabold" style={{ color: 'var(--ph-pink)' }}>
                    {PEHNAVA_INFO.hindiName}
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.18em]">PURE ETHNICITY</span>
                </div>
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
                  style={{ borderColor: 'var(--ph-border)' }}
                >
                  {n.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleMode}
              className="mt-5 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold"
              style={{ borderColor: 'var(--ph-border-strong)', backgroundColor: 'var(--ph-surface)' }}
            >
              <span>{mode === 'light' ? 'Switch to Royal Dark Mode' : 'Switch to Sandstone Light Mode'}</span>
              {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#E3B341]" />}
            </button>

            <div
              className="mt-auto space-y-2 border-t pt-5 text-xs"
              style={{ borderColor: 'var(--ph-border)', color: 'var(--ph-ink-muted)' }}
            >
              <p className="font-bold" style={{ color: 'var(--ph-pink)' }}>
                4 Stores in Jaipur · {PEHNAVA_INFO.hours}
              </p>
              <p>{PEHNAVA_INFO.flagshipAddress}</p>
              <a href={`tel:${PEHNAVA_INFO.phoneRaw}`} className="block font-bold" style={{ color: 'var(--ph-ink)' }}>
                {PEHNAVA_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: mode === 'light' ? 'rgba(250,246,240,0.95)' : 'rgba(17,13,15,0.95)',
          color: 'var(--ph-ink)',
          transform: showMobileBar ? 'translateY(0)' : 'translateY(110%)',
        }}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold" style={{ color: 'var(--ph-pink)' }}>
            पहनावा · Pure Ethnicity
          </p>
          <p className="truncate text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
            {bagCount > 0 ? `${bagCount} item${bagCount > 1 ? 's' : ''} in bag · Pan-India Shipping` : 'Fixed Online Prices · 4 Jaipur Stores'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBag}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold"
          style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
        >
          {bagCount > 0 ? `Checkout (${bagCount})` : 'View Bag'}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  )
}
