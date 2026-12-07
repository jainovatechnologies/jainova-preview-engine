'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Sun, Moon, Menu, X } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { useThemeMode } from '@/components/theme-context'
import { useCart } from '@/components/cart-context'

interface NyrahHeaderProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahHeader({ brand, brandQuery }: NyrahHeaderProps) {
  const { colorMode, toggleColorMode } = useThemeMode()
  const { totalCount, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const isOverlay = !scrolled
  const textColor = isOverlay ? '#FAF9F6' : 'var(--ink)'

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 transition-all duration-500"
        style={{
          backgroundColor: isOverlay
            ? 'transparent'
            : colorMode === 'dark'
              ? 'rgba(10, 15, 16, 0.92)'
              : 'rgba(250, 249, 246, 0.94)',
          backdropFilter: isOverlay ? 'none' : 'blur(12px)',
          borderBottom: isOverlay
            ? 'none'
            : '1px solid var(--border)',
          color: textColor,
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 sm:px-8">
          {/* Left Whisper Nav */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center lg:hidden"
              style={{ color: textColor }}
            >
              <Menu className="h-5 w-5" />
            </button>

            <nav className="hidden lg:flex items-center gap-6 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em]">
              <a href="#gallery" className="whitespace-nowrap transition-opacity hover:opacity-65">
                Collections
              </a>
              <a href="#vault" className="whitespace-nowrap transition-opacity hover:opacity-65">
                The Vault
              </a>
              <a href="#calculator" className="whitespace-nowrap transition-opacity hover:opacity-65">
                Gold Rate
              </a>
              <a href="#atelier" className="whitespace-nowrap transition-opacity hover:opacity-65">
                Al Karama
              </a>
            </nav>
          </div>

          {/* Center Monumental Maison Wordmark */}
          <Link href={appendQs('/')} className="flex flex-col items-center justify-center text-center whitespace-nowrap">
            <span className="font-heading text-lg sm:text-2xl font-medium tracking-[0.28em] sm:tracking-[0.34em] leading-none">
              NYRAH
            </span>
            <span
              className="mt-1 text-[7px] sm:text-[8px] font-semibold uppercase tracking-[0.26em] sm:tracking-[0.36em]"
              style={{ color: isOverlay ? '#E6C98B' : 'var(--badge-ink)' }}
            >
              GOLD &amp; DIAMONDS · DUBAI
            </span>
          </Link>

          {/* Right Minimal Utilities */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={toggleColorMode}
              aria-label="Toggle Light/Dark mode"
              className="flex h-8 w-8 items-center justify-center transition-opacity hover:opacity-70"
              style={{ color: textColor }}
            >
              {colorMode === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-[#E6C98B]" />
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-75"
              style={{ color: textColor }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span
                className="flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold"
                style={{
                  backgroundColor: isOverlay ? '#C8A45D' : 'var(--accent)',
                  color: isOverlay ? '#0A0F10' : 'var(--accent-ink)',
                }}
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
          className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-72 flex-col p-7 shadow-2xl"
            style={{ backgroundColor: '#0A2C2F', color: '#FAF9F6' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <span className="font-heading text-xl tracking-[0.28em]">NYRAH</span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-5 text-xs font-semibold uppercase tracking-[0.22em]">
              <a href="#gallery" onClick={() => setMobileOpen(false)}>Collections</a>
              <a href="#vault" onClick={() => setMobileOpen(false)}>The Vault</a>
              <a href="#calculator" onClick={() => setMobileOpen(false)}>Live Gold Rate</a>
              <a href="#atelier" onClick={() => setMobileOpen(false)}>Al Karama Showroom</a>
              <Link href={appendQs('/shop')} onClick={() => setMobileOpen(false)}>Shop All</Link>
            </nav>
            <div className="mt-auto border-t border-white/15 pt-5 text-xs text-white/70">
              <p className="font-semibold text-[#E6C98B]">{brand.brand.landmark}</p>
              <p className="mt-1">{brand.brand.hours}</p>
              <p className="mt-1">{brand.brand.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
