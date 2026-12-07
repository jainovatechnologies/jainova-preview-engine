'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Search,
  ShoppingBag,
  Sun,
  Moon,
  X,
  Menu,
  CalendarCheck2,
  ArrowRight,
  Heart,
} from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import type { ThemePreset } from '@/src/themes/presets'
import { useThemeMode } from '@/components/theme-context'
import { useCart } from '@/components/cart-context'
import { cn, formatPrice } from '@/lib/utils'

interface MegaHeaderProps {
  brand: BrandConfig
  theme: ThemePreset
  brandQuery?: string | null
  onOpenIgDemo?: () => void
}

export function MegaHeader({ brand, theme, brandQuery, onOpenIgDemo }: MegaHeaderProps) {
  const { colorMode, toggleColorMode } = useThemeMode()
  const { totalCount, wishlistIds, openCart } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isClinic = brand.mode === 'clinic'
  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''
  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    if (!q) return brand.catalog.items.slice(0, 4)
    return brand.catalog.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    )
  }, [brand.catalog.items, searchTerm])

  const navLinks = isClinic
    ? [
        { label: 'Treatments', href: appendQs('/#featured') },
        { label: 'Book Slot', href: appendQs('/#appointment-desk') },
        { label: 'Clinic Story', href: appendQs('/#showroom') },
      ]
    : [
        { label: 'Shop All', href: appendQs('/shop') },
        { label: 'Collections', href: appendQs('/#collections') },
        { label: 'Lookbook', href: appendQs('/#lookbook') },
        { label: `${brand.brand.city} Store`, href: appendQs('/#showroom') },
      ]

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor:
            colorMode === 'dark' ? 'rgba(9, 9, 11, 0.90)' : 'rgba(250, 249, 247, 0.92)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Top Announcement Bar */}
        <div
          className="px-4 py-2 text-center text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{
            backgroundColor:
              brand.preset === 'dubai-luxury-jewellery'
                ? '#0D5C63'
                : colorMode === 'dark'
                  ? '#16161B'
                  : '#111111',
            color:
              brand.preset === 'dubai-luxury-jewellery'
                ? '#FAF9F6'
                : colorMode === 'dark'
                  ? '#DFC48F'
                  : '#FAF9F7',
          }}
        >
          {brand.brand.announcementText}
        </div>

        {/* Live Dubai Gold Rate Ticker Bar (Jewellery brands only) */}
        {brand.brand.goldRates && brand.brand.goldRates.length > 0 && (
          <div
            className="border-b px-4 py-1.5"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface-elevated)',
              color: 'var(--ink)',
            }}
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] sm:text-[11px] font-semibold tracking-wide">
              <span
                className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em]"
                style={{ color: 'var(--badge-ink)' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Dubai Gold Rate
              </span>
              {brand.brand.goldRates.map((g) => (
                <span key={g.label} className="inline-flex items-center gap-1">
                  <span style={{ color: 'var(--ink-muted)' }}>{g.label}:</span>
                  <strong>{g.rate}</strong>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Main Navigation Row */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link href={appendQs('/')} className="flex items-center gap-3 min-w-0">
              {brand.brand.logo ? (
                <img
                  src={brand.brand.logo}
                  alt={`${brand.brand.name} logo`}
                  className="h-10 w-10 shrink-0 rounded-sm border object-cover shadow-2xs"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              ) : (
                <span
                  className={cn(
                    'hidden sm:flex h-10 w-10 shrink-0 items-center justify-center border text-xs font-extrabold tracking-[0.18em]',
                    theme.classes.buttonRadius
                  )}
                  style={{
                    borderColor: 'var(--ink)',
                    color: 'var(--ink)',
                  }}
                >
                  {brand.brand.monogram}
                </span>
              )}
              <div className="min-w-0">
                <p
                  className="font-heading whitespace-nowrap text-[15px] sm:text-xl font-bold uppercase leading-none tracking-[0.1em]"
                  style={{ color: 'var(--ink)' }}
                >
                  {brand.brand.name}
                </p>
                <p
                  className="mt-1 hidden sm:block truncate text-[10px] font-medium uppercase tracking-[0.18em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {brand.brand.landmark}
                </p>
              </div>
            </Link>
          </div>

          {/* Center: Editorial Mega Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-65"
                style={{ color: 'var(--ink)' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Utilities (Search, Theme Toggle, Wishlist, Bag) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {!isClinic && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className={cn(
                  'flex h-9 w-9 items-center justify-center border transition-colors hover:opacity-75',
                  theme.classes.buttonRadius
                )}
                style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
              >
                <Search className="h-4 w-4" />
              </button>
            )}

            {/* Light / Dark Mode Toggle (Desktop bar; inside mobile drawer on <lg) */}
            <button
              type="button"
              onClick={toggleColorMode}
              aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={colorMode === 'light' ? 'Switch to Dark Luxury Mode' : 'Switch to Editorial Light Mode'}
              className={cn(
                'hidden lg:inline-flex h-9 items-center gap-1.5 border px-2.5 text-[11px] font-semibold transition-colors hover:opacity-80',
                theme.classes.buttonRadius
              )}
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {colorMode === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="hidden md:inline">Light</span>
                </>
              )}
            </button>

            {!isClinic && wishlistIds.length > 0 && (
              <Link
                href={appendQs('/shop')}
                aria-label="Saved items"
                className={cn(
                  'hidden sm:flex relative h-9 w-9 items-center justify-center border',
                  theme.classes.buttonRadius
                )}
                style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
              >
                <Heart className="h-4 w-4 fill-current" />
                <span
                  className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  {wishlistIds.length}
                </span>
              </Link>
            )}

            {isClinic ? (
              <Link
                href={appendQs('/#appointment-desk')}
                className={cn(
                  'inline-flex h-9 items-center gap-2 px-4 text-[11px] font-bold uppercase tracking-[0.14em]',
                  theme.classes.buttonRadius
                )}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <CalendarCheck2 className="h-3.5 w-3.5" />
                Book Slot
              </Link>
            ) : (
              <button
                type="button"
                onClick={openCart}
                aria-label="Open shopping bag"
                className={cn(
                  'inline-flex h-9 items-center gap-2 px-3.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-90',
                  theme.classes.buttonRadius
                )}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Bag</span>
                <span
                  className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold"
                  style={{
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink)',
                  }}
                >
                  {totalCount}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Live Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className={cn('w-full max-w-2xl border p-5 shadow-2xl', theme.classes.cardRadius)}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
              <Search className="h-4 w-4 opacity-60" />
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search suede jackets, Korean sweaters, overcoats..."
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: 'var(--ink)' }}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.slug}${qs}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3 border p-2.5 transition-colors hover:opacity-85"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-12 shrink-0 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                      {item.category}
                    </p>
                    <p className="truncate text-xs font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-xs font-bold">{formatPrice(item.price, brand.brand.currency)}</p>
                  </div>
                </Link>
              ))}
              {searchResults.length === 0 && (
                <p className="col-span-2 py-6 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
                  No garments matched &ldquo;{searchTerm}&rdquo;. Try &ldquo;Suede&rdquo;, &ldquo;Korean&rdquo;, or &ldquo;Overcoat&rdquo;.
                </p>
              )}
            </div>

            <div className="mt-4 flex justify-end border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <Link
                href={appendQs('/shop')}
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink)' }}
              >
                View Full Catalog <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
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
              <span className="font-heading text-xl font-semibold tracking-wider">
                {brand.brand.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold uppercase tracking-[0.16em]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={toggleColorMode}
                className="flex w-full items-center justify-between border px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <span>{colorMode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}</span>
                {colorMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
            </div>

            <div className="mt-auto border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>{brand.brand.landmark}</p>
              <p className="mt-1">{brand.brand.hours}</p>
              <p className="mt-1">{brand.brand.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
