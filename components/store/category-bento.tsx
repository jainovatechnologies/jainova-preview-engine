'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'

interface CategoryBentoProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function CategoryBento({ brand, brandQuery }: CategoryBentoProps) {
  if (!brand.categories || brand.categories.length === 0) return null

  const buildCategoryHref = (categoryFilter: string) => {
    const params = new URLSearchParams()
    params.set('category', categoryFilter)
    if (brandQuery) params.set('brand', brandQuery)
    return `/shop?${params.toString()}`
  }

  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: 'var(--badge-ink)' }}
          >
            SHOP BY CATEGORY
          </p>
          <h2 className="font-heading mt-2 text-3xl sm:text-5xl" style={{ color: 'var(--ink)' }}>
            Curated Silhouettes
          </h2>
        </div>
        <Link
          href={brandQuery ? `/shop?brand=${encodeURIComponent(brandQuery)}` : '/shop'}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] underline-offset-4 hover:underline"
          style={{ color: 'var(--ink)' }}
        >
          View Full Archive <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* 5-Tile Editorial Bento Grid */}
      <div className="mt-10 grid gap-4 md:grid-cols-12 md:grid-rows-2">
        {brand.categories.slice(0, 5).map((tile, idx) => {
          const isLead = idx === 0
          return (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={
                isLead
                  ? 'md:col-span-6 md:row-span-2 min-h-[380px] md:min-h-[540px]'
                  : 'md:col-span-3 min-h-[250px] md:min-h-[262px]'
              }
            >
              <Link
                href={buildCategoryHref(tile.categoryFilter)}
                className="group relative flex h-full w-full overflow-hidden border"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-elevated)',
                }}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9,9,11,0.84) 0%, rgba(9,9,11,0.22) 55%, rgba(9,9,11,0.05) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFC48F]">
                      {tile.itemCountLabel}
                    </p>
                    <h3 className="font-heading mt-1 text-2xl sm:text-3xl leading-tight">
                      {tile.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/80 line-clamp-1">{tile.subtitle}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/35 backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
