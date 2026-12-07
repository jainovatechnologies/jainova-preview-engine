'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Heart, ShoppingBag, Check, ArrowRight } from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { useCart } from '@/components/cart-context'
import { formatPrice } from '@/lib/utils'

interface VvArrivalsGridProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvArrivalsGrid({ brand, brandQuery }: VvArrivalsGridProps) {
  const { addItem, toggleWishlist, isWishlisted } = useCart()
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
    addItem(item, size, true, item.colors?.[0])
    setAddedId(item.id)
    window.setTimeout(() => setAddedId((c) => (c === item.id ? null : c)), 1100)
  }

  return (
    <section id="arrivals" className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
              {brand.catalog.eyebrow}
            </p>
            <h2 className="font-heading mt-1.5 text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.03em]">
              {brand.catalog.title}
            </h2>
          </div>

          <Link
            href={`/shop${qs}`}
            className="inline-flex self-start items-center gap-2 border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-75 sm:self-auto"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            View All ({brand.catalog.items.length}) <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Zara / Snitch Standard: Crisp 2-Column Grid on Mobile (390px), 4-Column Grid on Desktop */}
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
          {brand.catalog.items.map((item) => {
            const activeSize = selectedSizes[item.id] ?? 'L'
            const wish = isWishlisted(item.id)
            const justAdded = addedId === item.id
            const discountPct =
              item.mrp && item.mrp > item.price
                ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                : null

            return (
              <article key={item.id} className="group flex flex-col">
                {/* Clean Garment Frame — Zoom on Hover, NEVER Swaps to Unrelated Garment */}
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden border"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface-elevated)',
                  }}
                >
                  <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                  </Link>

                  {/* Minimal Top Row */}
                  <div className="pointer-events-none absolute inset-x-2 top-2 sm:inset-x-3 sm:top-3 flex items-start justify-between gap-1">
                    {item.badge ? (
                      <span className="bg-black/80 px-2 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs">
                        {item.badge}
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label={wish ? 'Remove from wishlist' : 'Save to wishlist'}
                      className="pointer-events-auto flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/90 text-[#111111]"
                    >
                      <Heart className={`h-3.5 w-3.5 ${wish ? 'fill-red-600 text-red-600' : ''}`} />
                    </button>
                  </div>

                  {/* Desktop Hover Quick-Size M–XXL + Add to Bag Bar */}
                  {item.sizes && item.sizes.length > 0 && (
                    <div className="hidden lg:block absolute inset-x-2.5 bottom-2.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="bg-white/95 p-2 text-[#111111] shadow-lg backdrop-blur-xs">
                        <div className="grid grid-cols-4 gap-1">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((p) => ({ ...p, [item.id]: sz }))
                              }
                              className={`py-1 text-[10px] font-bold transition-colors ${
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

                {/* Tight Zara-Style Product Metadata */}
                <div className="mt-2.5 sm:mt-3 flex flex-1 flex-col">
                  <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    {item.category}
                  </p>
                  <Link
                    href={`/product/${item.slug}${qs}`}
                    className="font-heading mt-0.5 line-clamp-2 text-xs sm:text-base font-bold leading-snug tracking-[-0.01em] hover:underline"
                    style={{ color: 'var(--ink)' }}
                  >
                    {item.name}
                  </Link>

                  <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                    <span className="text-xs sm:text-sm font-extrabold">
                      {formatPrice(item.price, 'INR')}
                    </span>
                    {item.mrp && item.mrp > item.price && (
                      <span className="text-[10px] sm:text-xs line-through opacity-50">
                        {formatPrice(item.mrp, 'INR')}
                      </span>
                    )}
                    {discountPct && (
                      <span className="text-[9px] sm:text-[10px] font-bold" style={{ color: 'var(--badge-ink)' }}>
                        -{discountPct}%
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
