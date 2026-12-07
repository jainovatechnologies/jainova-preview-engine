'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingBag, Sun, Moon, Menu, X, ArrowRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { useThemeMode } from '@/components/theme-context'
import { useCart } from '@/components/cart-context'
import { formatPrice } from '@/lib/utils'

interface VvHeaderProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvHeader({ brand, brandQuery }: VvHeaderProps) {
  const { colorMode, toggleColorMode } = useThemeMode()
  const { totalCount, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    )
  }, [brand.catalog.items, searchTerm])

  const isOverlay = !scrolled
  const inkColor = isOverlay ? '#FAF9F7' : 'var(--ink)'

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 transition-all duration-300">
        {/* Sleek Single-Line Scrolling Marquee Announcement Bar */}
        <div className="overflow-hidden bg-[#0A0A0B] py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6DFD3]">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-10">
                <span>PAN INDIA PREPAID DELIVERY</span>
                <span className="opacity-40">•</span>
                <span>WTP MALL JAIPUR SHOP S14</span>
                <span className="opacity-40">•</span>
                <span>WINTER &apos;26 DROP LIVE</span>
                <span className="opacity-40">•</span>
                <span>FREE INSURED SHIPPING ABOVE ₹1,499</span>
                <span className="opacity-40">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar — Zero Mobile Truncation */}
        <div
          className="transition-all duration-300"
          style={{
            backgroundColor: isOverlay
              ? 'rgba(9, 9, 11, 0.25)'
              : colorMode === 'dark'
                ? 'rgba(9, 9, 11, 0.94)'
                : 'rgba(250, 249, 247, 0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: isOverlay ? 'none' : '1px solid var(--border)',
            color: inkColor,
          }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 lg:px-8">
            {/* Left: Hamburger (Mobile) + Full Brand Identity */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 shrink-0 items-center justify-center lg:hidden"
                style={{ color: inkColor }}
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link
                href={appendQs('/')}
                className="flex items-center gap-2.5 whitespace-nowrap"
              >
                {brand.brand.logo && (
                  <img
                    src={brand.brand.logo}
                    alt="Videshi Vastra"
                    className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-xs border border-white/25 object-cover"
                  />
                )}
                <span className="font-heading text-[15px] sm:text-lg font-extrabold uppercase tracking-[0.12em] leading-none">
                  VIDESHI VASTRA
                </span>
              </Link>
            </div>

            {/* Center: Crisp Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.18em]">
              <Link href={appendQs('/shop')} className="transition-opacity hover:opacity-65">
                Shop
              </Link>
              <a href="#collections" className="transition-opacity hover:opacity-65">
                Collections
              </a>
              <a href="#reels" className="transition-opacity hover:opacity-65">
                Reels
              </a>
              <a href="#showroom" className="transition-opacity hover:opacity-65">
                WTP Store
              </a>
            </nav>

            {/* Right: Search, Theme Toggle (Desktop only — inside drawer on mobile!), Bag */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="flex h-9 w-9 shrink-0 items-center justify-center transition-opacity hover:opacity-70"
                style={{ color: inkColor }}
              >
                <Search className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleColorMode}
                aria-label="Toggle Light/Dark theme"
                className="hidden lg:flex h-9 w-9 shrink-0 items-center justify-center transition-opacity hover:opacity-70"
                style={{ color: inkColor }}
              >
                {colorMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#DFC48F]" />}
              </button>

              <button
                type="button"
                onClick={openCart}
                aria-label="Open bag"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: isOverlay ? '#FAF9F7' : 'var(--accent)',
                  color: isOverlay ? '#09090B' : 'var(--accent-ink)',
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Bag</span>
                <span className="font-extrabold">({totalCount})</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Hamburger Drawer (Includes Light/Dark Theme Toggle!) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-76 flex-col border-r p-6 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border)' }}>
              <span className="font-heading text-base font-extrabold uppercase tracking-[0.14em]">
                VIDESHI VASTRA
              </span>
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-5 text-xs font-bold uppercase tracking-[0.18em]">
              <Link href={appendQs('/shop')} onClick={() => setMobileMenuOpen(false)}>
                Shop All Arrivals
              </Link>
              <a href="#collections" onClick={() => setMobileMenuOpen(false)}>
                Collections
              </a>
              <a href="#reels" onClick={() => setMobileMenuOpen(false)}>
                WTP Mall Reels
              </a>
              <a href="#showroom" onClick={() => setMobileMenuOpen(false)}>
                Flagship Showroom
              </a>
            </nav>

            {/* Theme Toggle Neatly Inside Mobile Drawer */}
            <div className="mt-8 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={toggleColorMode}
                className="flex w-full items-center justify-between border px-4 py-3 text-xs font-bold uppercase tracking-[0.14em]"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <span>{colorMode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}</span>
                {colorMode === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
            </div>

            <div className="mt-auto border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                Shop S14, Dubai Bazar · WTP Mall, Jaipur
              </p>
              <p className="mt-1">{brand.brand.hours}</p>
              <p className="mt-1">{brand.brand.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      )}

      {/* Live Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 pt-16 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl border p-5 shadow-2xl"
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
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.slug}${qs}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3 border p-2.5 transition-opacity hover:opacity-80"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  <img src={item.image} alt={item.name} className="h-16 w-12 shrink-0 object-cover object-top" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                      {item.category}
                    </p>
                    <p className="truncate text-xs font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-xs font-bold">{formatPrice(item.price, 'INR')}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-4 flex justify-end border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <Link
                href={appendQs('/shop')}
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              >
                View All Drops <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
