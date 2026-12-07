'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Check, ArrowRight, Clock, CalendarPlus } from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { useCart } from '@/components/cart-context'
import { formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface FeaturedArrivalsProps {
  brand: BrandConfig
  brandQuery?: string | null
  selectedClinicServiceId?: string
  onSelectClinicService?: (item: CatalogItem) => void
}

export function FeaturedArrivals({
  brand,
  brandQuery,
  selectedClinicServiceId,
  onSelectClinicService,
}: FeaturedArrivalsProps) {
  const { addItem, toggleWishlist, isWishlisted } = useCart()
  const isClinic = brand.mode === 'clinic'

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    for (const item of brand.catalog.items) {
      init[item.id] = item.sizes?.[1] ?? item.sizes?.[0] ?? 'L'
    }
    return init
  })
  const [addedId, setAddedId] = useState<string | null>(null)

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  const handleQuickAdd = (item: CatalogItem) => {
    const size = selectedSizes[item.id] ?? item.sizes?.[0] ?? 'L'
    addItem(item, size, true)
    setAddedId(item.id)
    window.setTimeout(() => {
      setAddedId((curr) => (curr === item.id ? null : curr))
    }, 1100)
  }

  return (
    <section
      id="featured"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--badge-ink)' }}
            >
              {brand.catalog.eyebrow}
            </p>
            <h2 className="font-heading mt-2 text-3xl sm:text-5xl" style={{ color: 'var(--ink)' }}>
              {brand.catalog.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm" style={{ color: 'var(--ink-muted)' }}>
              {brand.catalog.subtitle}
            </p>
          </div>

          {!isClinic && (
            <Link
              href={`/shop${qs}`}
              className="inline-flex self-start items-center gap-2 border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-80 sm:self-auto"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              Shop All ({brand.catalog.items.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* 4-Column Luxury Product Grid */}
        <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {brand.catalog.items.map((item, idx) => {
            const activeSize = selectedSizes[item.id] ?? item.sizes?.[0] ?? 'L'
            const wish = isWishlisted(item.id)
            const justAdded = addedId === item.id
            const discountPct =
              item.mrp && item.mrp > item.price
                ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                : null
            const secondaryImg = item.gallery?.[1]

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                className="group flex flex-col"
              >
                {/* Media Container */}
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden border"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-elevated)',
                  }}
                >
                  {isClinic ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      {secondaryImg && (
                        <img
                          src={secondaryImg}
                          alt={`${item.name} alternate view`}
                          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      )}
                    </Link>
                  )}

                  {/* Top Badges + Wishlist */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1.5">
                      {item.karat && (
                        <span className="bg-[#0D5C63]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs">
                          {item.karat}{item.weightGrams ? ` · ${item.weightGrams}` : ''}
                        </span>
                      )}
                      {item.badge && (
                        <span className="bg-black/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xs">
                          {item.badge}
                        </span>
                      )}
                      {discountPct && !isClinic && (
                        <span className="bg-[#7C5D29] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          -{discountPct}%
                        </span>
                      )}
                    </div>

                    {!isClinic && (
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        aria-label={wish ? 'Remove from wishlist' : 'Add to wishlist'}
                        className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-xs transition-transform hover:scale-105"
                      >
                        <Heart className={`h-3.5 w-3.5 ${wish ? 'fill-red-600 text-red-600' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Quick Size + Quick Add Bar (E-Commerce) */}
                  {!isClinic && item.sizes && item.sizes.length > 0 && (
                    <div className="absolute inset-x-2.5 bottom-2.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
                      <div className="bg-white/95 p-2 text-[#111111] shadow-lg backdrop-blur-xs">
                        <div className="flex flex-wrap gap-1">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                              }
                              className={`min-w-[32px] flex-1 py-1 text-[10px] font-bold transition-colors ${
                                activeSize === sz
                                  ? 'bg-[#111111] text-white'
                                  : 'bg-[#F3F1EC] text-[#111111] hover:bg-[#E4E0D8]'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item)}
                          className="mt-1.5 flex w-full items-center justify-center gap-1.5 bg-[#111111] py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white hover:bg-black"
                        >
                          {justAdded ? (
                            <>
                              <Check className="h-3 w-3" /> Added ({activeSize})
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="h-3 w-3" /> Quick Add · {activeSize}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Metadata */}
                <div className="mt-3.5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em]">
                    <span style={{ color: 'var(--ink-muted)' }}>{item.category}</span>
                    {isClinic && item.duration && (
                      <span className="inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                        <Clock className="h-3 w-3" /> {item.duration}
                      </span>
                    )}
                  </div>

                  {isClinic ? (
                    <h3 className="font-heading mt-1 text-xl leading-snug">{item.name}</h3>
                  ) : (
                    <Link
                      href={`/product/${item.slug}${qs}`}
                      className="font-heading mt-1 text-xl leading-snug hover:underline"
                      style={{ color: 'var(--ink)' }}
                    >
                      {item.name}
                    </Link>
                  )}

                  {item.spec && (
                    <p className="mt-0.5 text-xs line-clamp-1" style={{ color: 'var(--ink-muted)' }}>
                      {item.spec}
                    </p>
                  )}

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-sm font-extrabold" style={{ color: 'var(--ink)' }}>
                      {formatPrice(item.price, brand.brand.currency)}
                    </span>
                    {item.mrp && item.mrp > item.price && (
                      <span
                        className="text-xs line-through opacity-55"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {formatPrice(item.mrp, brand.brand.currency)}
                      </span>
                    )}
                  </div>

                  {brand.brand.tabbyEnabled && (
                    <p
                      className="mt-1.5 inline-flex items-center gap-1.5 self-start rounded-xs px-2 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      <span>4 × {formatTabbyInstallment(item.price)}</span>
                      <span className="opacity-70">with Tabby</span>
                    </p>
                  )}

                  {/* Mobile Always-Visible Quick Add / Clinic Selector */}
                  {isClinic ? (
                    <button
                      type="button"
                      onClick={() => onSelectClinicService?.(item)}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 border py-2.5 text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        borderColor: 'var(--accent)',
                        backgroundColor:
                          selectedClinicServiceId === item.id ? 'var(--accent)' : 'transparent',
                        color:
                          selectedClinicServiceId === item.id
                            ? 'var(--accent-ink)'
                            : 'var(--accent)',
                      }}
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      {selectedClinicServiceId === item.id ? 'Selected' : 'Select Slot'}
                    </button>
                  ) : (
                    <div className="mt-3 sm:hidden space-y-1.5">
                      {item.sizes && (
                        <div className="flex flex-wrap gap-1">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                              }
                              className="min-w-[34px] flex-1 border py-1 text-[10px] font-bold"
                              style={{
                                borderColor:
                                  activeSize === sz ? 'var(--ink)' : 'var(--border-strong)',
                                backgroundColor:
                                  activeSize === sz ? 'var(--accent)' : 'transparent',
                                color: activeSize === sz ? 'var(--accent-ink)' : 'var(--ink)',
                              }}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        className="flex w-full items-center justify-center gap-1.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em]"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-ink)',
                        }}
                      >
                        <ShoppingBag className="h-3 w-3" /> Add to Bag · {activeSize}
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
