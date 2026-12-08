'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react'
import { CLASA_INFO } from '../clasa-data'
import { useClasaTheme } from './clasa-theme-context'

interface ClasaHeaderProps {
  brandQuery?: string | null
  cartCount: number
  onOpenReserve: (tab?: 'table' | 'order') => void
}

const NAV = [
  { href: '#reels', label: 'Reels' },
  { href: '#story', label: 'The Courtyard' },
  { href: '#menu', label: 'Menu' },
  { href: '#nights', label: 'Events' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export function ClasaHeader({ brandQuery, cartCount, onOpenReserve }: ClasaHeaderProps) {
  const { mode, toggleMode, setLocked } = useClasaTheme()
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
                ? 'rgba(250, 246, 240, 0.88)'
                : 'rgba(15, 14, 13, 0.88)'
              : 'transparent',
            backdropFilter: solid ? 'blur(14px) saturate(1.25)' : 'none',
            borderBottom: solid ? '1px solid var(--cc-border)' : '1px solid transparent',
            color: 'var(--cc-ink)',
          }}
        >
          <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
                style={{ color: 'var(--cc-ink)' }}
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link href={homeHref} className="flex items-center" aria-label="Clasa Cafe home">
                <img
                  src="/images/clasa/logo.png"
                  alt="Clasa Cafe"
                  className={`h-8 w-auto object-contain transition-all sm:h-9 ${mode === 'dark' ? 'invert brightness-95' : ''}`}
                />
              </Link>
            </div>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.16em] lg:flex"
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
                    style={{ backgroundColor: 'var(--cc-gold)' }}
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Light / Dark Mode Toggle */}
              <button
                type="button"
                onClick={toggleMode}
                aria-label={mode === 'light' ? 'Switch to Evening Dark Mode' : 'Switch to Sunlit Light Mode'}
                title={mode === 'light' ? 'Evening Fairy-Lights Mode' : 'Sunlit Canopy Mode'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: 'var(--cc-border-strong)',
                  backgroundColor: 'var(--cc-surface)',
                  color: 'var(--cc-ink)',
                }}
              >
                {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#D9AA5F]" />}
              </button>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenReserve('order')}
                  aria-label="View table pre-order"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors"
                  style={{
                    borderColor: 'var(--cc-gold)',
                    backgroundColor: 'var(--cc-gold-soft)',
                    color: 'var(--cc-ink)',
                  }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
                  <span>{cartCount}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenReserve('table')}
                className="group inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition-transform hover:scale-[1.03] sm:px-5"
                style={{
                  backgroundColor: 'var(--cc-cta-bg)',
                  color: 'var(--cc-cta-fg)',
                }}
              >
                Reserve Table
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
            style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--cc-border)' }}>
              <img
                src="/images/clasa/logo.png"
                alt="Clasa Cafe"
                className={`h-8 w-auto object-contain ${mode === 'dark' ? 'invert brightness-95' : ''}`}
              />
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
                  style={{ borderColor: 'var(--cc-border)' }}
                >
                  {n.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleMode}
              className="mt-5 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <span>{mode === 'light' ? 'Switch to Evening Dark Mode' : 'Switch to Sunlit Light Mode'}</span>
              {mode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#D9AA5F]" />}
            </button>

            <div
              className="mt-auto space-y-2 border-t pt-5 text-xs"
              style={{ borderColor: 'var(--cc-border)', color: 'var(--cc-ink-muted)' }}
            >
              <p className="font-bold" style={{ color: 'var(--cc-gold)' }}>
                {CLASA_INFO.hoursShort}
              </p>
              <p>{CLASA_INFO.addressShort}</p>
              <a href={`tel:${CLASA_INFO.phoneRaw}`} className="block font-bold" style={{ color: 'var(--cc-ink)' }}>
                {CLASA_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Bar (appears cleanly after scrolling past hero) */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden"
        style={{
          borderColor: 'var(--cc-border)',
          backgroundColor: mode === 'light' ? 'rgba(250,246,240,0.94)' : 'rgba(15,14,13,0.94)',
          color: 'var(--cc-ink)',
          transform: showMobileBar ? 'translateY(0)' : 'translateY(110%)',
        }}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold" style={{ color: 'var(--cc-gold)' }}>
            Clasa Courtyard
          </p>
          <p className="truncate text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
            {cartCount > 0 ? `${cartCount} item${cartCount > 1 ? 's' : ''} in pre-order` : '10 AM – 11 PM · Nirman Nagar'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenReserve(cartCount > 0 ? 'order' : 'table')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold"
          style={{ backgroundColor: 'var(--cc-cta-bg)', color: 'var(--cc-cta-fg)' }}
        >
          {cartCount > 0 ? `Order (${cartCount})` : 'Reserve Table'}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </>
  )
}
