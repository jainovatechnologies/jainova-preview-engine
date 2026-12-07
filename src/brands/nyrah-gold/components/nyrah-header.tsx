'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Sun, Moon, Menu, X, MessageCircle } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { useThemeMode } from '@/components/theme-context'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl } from '@/lib/utils'

interface NyrahHeaderProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahHeader({ brand, brandQuery }: NyrahHeaderProps) {
  const { colorMode, toggleColorMode } = useThemeMode()
  const { totalCount, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const conciergeUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like today's live Dubai gold rates & collection assistance.`
  )

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor:
            colorMode === 'dark' ? 'rgba(10, 15, 16, 0.90)' : 'rgba(250, 249, 246, 0.92)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Peacock Teal Top Bar + Live Dubai Gold Rate Ticker */}
        <div
          className="px-4 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-wide"
          style={{ backgroundColor: '#0D5C63', color: '#FAF9F6' }}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.16em] text-[#E6C98B]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
                Dubai Live Gold
              </span>
              {(brand.brand.goldRates ?? []).map((g) => (
                <span key={g.label} className="inline-flex items-center gap-1">
                  <span className="opacity-75">{g.label}</span>
                  <strong className="font-semibold text-white">{g.rate}</strong>
                </span>
              ))}
            </div>
            <p className="hidden lg:block text-[10px] uppercase tracking-[0.18em] text-[#E6C98B]">
              0% Making Charges Select Collections · Next-Day UAE Delivery
            </p>
          </div>
        </div>

        {/* Centered Maison Luxury Header (Messika / Cartier inspired) */}
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Left Navigation */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.18em]">
              <a href="#gallery" className="transition-opacity hover:opacity-60">
                Collections
              </a>
              <a href="#vault" className="transition-opacity hover:opacity-60">
                Vault
              </a>
              <a href="#calculator" className="transition-opacity hover:opacity-60">
                Gold Rate
              </a>
              <a href="#atelier" className="transition-opacity hover:opacity-60">
                Al Karama
              </a>
            </nav>
          </div>

          {/* Center Brand Wordmark + Real NGD Monogram */}
          <Link
            href={appendQs('/')}
            className="flex items-center justify-center gap-2.5 text-center"
          >
            {brand.brand.logo && (
              <img
                src={brand.brand.logo}
                alt="Nyrah Gold & Diamonds monogram"
                className="h-9 w-9 shrink-0 rounded-full border object-cover"
                style={{ borderColor: '#C8A45D' }}
              />
            )}
            <div className="text-left">
              <p
                className="font-heading text-lg sm:text-2xl font-semibold tracking-[0.22em] leading-none"
                style={{ color: 'var(--ink)' }}
              >
                NYRAH
              </p>
              <p
                className="mt-1 hidden sm:block text-[8px] font-bold uppercase tracking-[0.28em]"
                style={{ color: 'var(--badge-ink)' }}
              >
                GOLD &amp; DIAMONDS · DUBAI
              </p>
            </div>
          </Link>

          {/* Right Utilities */}
          <div className="flex items-center justify-end gap-2">
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink)',
              }}
            >
              <MessageCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              Concierge
            </a>

            <button
              type="button"
              onClick={toggleColorMode}
              aria-label="Toggle Light/Dark mode"
              className="flex h-9 w-9 items-center justify-center border transition-opacity hover:opacity-80"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {colorMode === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-[#C8A45D]" />}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open jewellery bag"
              className="inline-flex h-9 items-center gap-2 px-3.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span
                className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/65 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-72 flex-col border-r p-6 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border)' }}>
              <span className="font-heading text-xl tracking-[0.2em]">NYRAH</span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4 text-xs font-bold uppercase tracking-[0.18em]">
              <a href="#gallery" onClick={() => setMobileOpen(false)}>Collections</a>
              <a href="#vault" onClick={() => setMobileOpen(false)}>Shop by Budget</a>
              <a href="#calculator" onClick={() => setMobileOpen(false)}>Live Gold Calculator</a>
              <a href="#atelier" onClick={() => setMobileOpen(false)}>Al Karama Flagship</a>
              <Link href={appendQs('/shop')} onClick={() => setMobileOpen(false)}>Full Catalog</Link>
            </nav>
            <div className="mt-auto border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>{brand.brand.address}</p>
              <p className="mt-1">{brand.brand.hours}</p>
              <p className="mt-1">{brand.brand.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
