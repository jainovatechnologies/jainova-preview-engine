'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Heart, ShoppingBag, SlidersHorizontal, Check } from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { StoreFrame } from './store-frame'
import { useCart } from '@/components/cart-context'
import { formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface ShopViewProps {
  brand: BrandConfig
  brandQuery?: string | null
  initialCategory?: string | null
}

function ShopCatalogInner({ brand, brandQuery, initialCategory }: ShopViewProps) {
  const { addItem, toggleWishlist, isWishlisted } = useCart()
  const categories = useMemo(() => {
    const unique = Array.from(new Set(brand.catalog.items.map((i) => i.category)))
    return ['All', ...unique]
  }, [brand.catalog.items])

  const isJewellery = brand.mode === 'jewellery'

  const availableSizes = useMemo(() => {
    if (isJewellery) {
      return ['ALL', '18K', '22K', 'Diamond']
    }
    const ordered = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL']
    const found = new Set<string>()
    for (const item of brand.catalog.items) {
      item.sizes?.forEach((s) => found.add(s))
    }
    const sorted = ordered.filter((s) => found.has(s))
    return ['ALL', ...(sorted.length > 0 ? sorted : ['M', 'L', 'XL', 'XXL'])]
  }, [brand.catalog.items, isJewellery])

  const [activeCategory, setActiveCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : 'All'
  )
  const [sizeFilter, setSizeFilter] = useState<string>('ALL')
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured')
  const [cardSizes, setCardSizes] = useState<Record<string, string>>({})
  const [addedId, setAddedId] = useState<string | null>(null)

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  const filtered = useMemo(() => {
    let list = [...brand.catalog.items]
    if (activeCategory !== 'All') {
      list = list.filter((i) => i.category === activeCategory)
    }
    if (sizeFilter !== 'ALL') {
      if (isJewellery) {
        list = list.filter((i) =>
          (i.karat ?? i.spec ?? '').toLowerCase().includes(sizeFilter.toLowerCase())
        )
      } else {
        list = list.filter((i) => !i.sizes || i.sizes.includes(sizeFilter))
      }
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    }
    return list
  }, [brand.catalog.items, activeCategory, sizeFilter, sortBy])

  const handleAdd = (item: CatalogItem) => {
    const size = cardSizes[item.id] ?? (sizeFilter !== 'ALL' ? sizeFilter : item.sizes?.[1] ?? 'L')
    addItem(item, size, true)
    setAddedId(item.id)
    window.setTimeout(() => setAddedId((c) => (c === item.id ? null : c)), 1100)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="border-b pb-8" style={{ borderColor: 'var(--border)' }}>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
          {brand.brand.name} · ARCHIVE
        </p>
        <h1 className="font-heading mt-2 text-4xl sm:text-6xl">
          {activeCategory === 'All' ? 'All Imported Arrivals' : activeCategory}
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
          Showing {filtered.length} of {brand.catalog.items.length} curated pieces · Pan-India
          Prepaid Express Delivery
        </p>
      </div>

      {/* Filter & Sort Controls Bar */}
      <div
        className="mt-6 flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: 'var(--border)' }}
      >
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                style={{
                  borderColor: active ? 'var(--ink)' : 'var(--border-strong)',
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Size Filter + Price Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 mr-1">
              {isJewellery ? 'Purity:' : 'Size:'}
            </span>
            {availableSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSizeFilter(sz)}
                className="border px-2.5 py-1.5 text-[11px] font-bold transition-colors"
                style={{
                  borderColor: sizeFilter === sz ? 'var(--ink)' : 'var(--border-strong)',
                  backgroundColor: sizeFilter === sz ? 'var(--accent)' : 'transparent',
                  color: sizeFilter === sz ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                {sz}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 border px-3 py-1.5" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}>
            <SlidersHorizontal className="h-3.5 w-3.5 opacity-60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Sort products"
              className="bg-transparent text-xs font-semibold outline-none"
              style={{ color: 'var(--ink)' }}
            >
              <option value="featured" style={{ color: '#111' }}>
                Sort: Featured
              </option>
              <option value="price-asc" style={{ color: '#111' }}>
                Price: Low to High
              </option>
              <option value="price-desc" style={{ color: '#111' }}>
                Price: High to Low
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Filtered Grid */}
      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const activeSize = cardSizes[item.id] ?? item.sizes?.[1] ?? item.sizes?.[0] ?? 'L'
          const wish = isWishlisted(item.id)
          const justAdded = addedId === item.id
          return (
            <article key={item.id} className="group flex flex-col">
              <div
                className="relative aspect-[3/4] overflow-hidden border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-elevated)' }}
              >
                <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => toggleWishlist(item.id)}
                  aria-label="Toggle wishlist"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111]"
                >
                  <Heart className={`h-3.5 w-3.5 ${wish ? 'fill-red-600 text-red-600' : ''}`} />
                </button>

                {item.badge && (
                  <span className="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="mt-3.5 flex flex-1 flex-col">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
                  {item.category}
                </span>
                <Link
                  href={`/product/${item.slug}${qs}`}
                  className="font-heading mt-1 text-xl leading-snug hover:underline"
                >
                  {item.name}
                </Link>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-sm font-extrabold">
                    {formatPrice(item.price, brand.brand.currency)}
                  </span>
                  {item.mrp && item.mrp > item.price && (
                    <span className="text-xs line-through opacity-55">
                      {formatPrice(item.mrp, brand.brand.currency)}
                    </span>
                  )}
                </div>
                {item.karat && (
                  <p className="mt-1 text-[11px] font-semibold" style={{ color: 'var(--badge-ink)' }}>
                    {item.karat}{item.weightGrams ? ` · Net Wt: ${item.weightGrams}` : ''}
                  </p>
                )}
                {brand.brand.tabbyEnabled && (
                  <p className="mt-0.5 text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    4 × {formatTabbyInstallment(item.price)} with Tabby
                  </p>
                )}

                {item.sizes && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {item.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setCardSizes((p) => ({ ...p, [item.id]: sz }))}
                        className="min-w-[34px] flex-1 border py-1 text-[10px] font-bold"
                        style={{
                          borderColor: activeSize === sz ? 'var(--ink)' : 'var(--border-strong)',
                          backgroundColor: activeSize === sz ? 'var(--accent)' : 'transparent',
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
                  onClick={() => handleAdd(item)}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Added ({activeSize})
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag · {activeSize}
                    </>
                  )}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function ShopView(props: ShopViewProps) {
  return (
    <StoreFrame brand={props.brand} brandQuery={props.brandQuery}>
      {() => <ShopCatalogInner {...props} />}
    </StoreFrame>
  )
}
