'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'

interface VvInteractiveIndexProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvInteractiveIndex({ brand, brandQuery }: VvInteractiveIndexProps) {
  const categories = brand.categories ?? []
  const [activeIdx, setActiveIdx] = useState(0)

  if (categories.length === 0) return null

  const buildHref = (catFilter: string) => {
    const p = new URLSearchParams()
    p.set('category', catFilter)
    if (brandQuery) p.set('brand', brandQuery)
    return `/shop?${p.toString()}`
  }

  const activeCat = categories[activeIdx] ?? categories[0]

  return (
    <section
      id="collections"
      className="relative border-b py-14 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--badge-ink)' }}>
              CURATED ARCHIVE · SELECT SILHOUETTE
            </p>
            <h2 className="font-heading mt-1.5 text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.03em]">
              Shop by Silhouette
            </h2>
          </div>

          <Link
            href={brandQuery ? `/shop?brand=${encodeURIComponent(brandQuery)}` : '/shop'}
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold uppercase tracking-[0.16em] hover:underline"
          >
            All <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Desktop: Clean 2-Column Editorial Split (Left = Crisp Index, Right = Smooth Silky Crossfade Frame — Zero Overlapping Text) */}
        <div className="mt-10 hidden lg:grid grid-cols-12 items-center gap-12">
          <div className="col-span-7 border-t" style={{ borderColor: 'var(--border)' }}>
            {categories.slice(0, 5).map((cat, idx) => {
              const isActive = activeIdx === idx
              return (
                <Link
                  key={cat.id}
                  href={buildHref(cat.categoryFilter)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className="group flex items-center justify-between border-b py-6 transition-all duration-300"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div
                    className={`flex items-baseline gap-5 transition-transform duration-300 ${
                      isActive ? 'translate-x-3' : ''
                    }`}
                  >
                    <span
                      className="text-xs font-bold tracking-[0.2em]"
                      style={{ color: isActive ? 'var(--badge-ink)' : 'var(--ink-muted)' }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <span
                        className="font-heading block text-3xl xl:text-4xl font-extrabold uppercase tracking-[-0.03em] transition-opacity"
                        style={{ opacity: isActive ? 1 : 0.55 }}
                      >
                        {cat.title}
                      </span>
                      <span
                        className="mt-1 block text-xs transition-opacity"
                        style={{ color: 'var(--ink-muted)', opacity: isActive ? 1 : 0.6 }}
                      >
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-55">
                      {cat.itemCountLabel}
                    </span>
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300"
                      style={{
                        borderColor: isActive ? 'var(--ink)' : 'var(--border-strong)',
                        backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                        color: isActive ? 'var(--accent-ink)' : 'var(--ink)',
                      }}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Right: Dedicated Smooth Editorial Preview Frame */}
          <div className="col-span-5">
            <Link
              href={buildHref(activeCat.categoryFilter)}
              className="group relative block aspect-[3/4] w-full overflow-hidden border"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeCat.id}
                  src={activeCat.image}
                  alt={activeCat.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-top"
                />
              </AnimatePresence>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white"
                style={{
                  background: 'linear-gradient(180deg, transparent 0%, rgba(9,9,11,0.88) 100%)',
                }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFC48F]">
                  {activeCat.itemCountLabel}
                </p>
                <p className="font-heading mt-1 text-2xl font-bold uppercase">{activeCat.title}</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Mobile: Clean Horizontal Swipeable Lookbook Rail (Peek Next Card) */}
        <div className="mt-7 flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar lg:hidden">
          {categories.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              href={buildHref(cat.categoryFilter)}
              className="group relative aspect-[3/4] w-[62vw] max-w-[235px] shrink-0 snap-start overflow-hidden border"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 42%, rgba(9,9,11,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#DFC48F]">
                  {cat.itemCountLabel}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold uppercase leading-tight">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
