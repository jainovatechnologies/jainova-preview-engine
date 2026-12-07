'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'

gsap.registerPlugin(ScrollTrigger)

interface VvCategoryRailProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvCategoryRail({ brand, brandQuery }: VvCategoryRailProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const categories = brand.categories ?? []

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vv-cat-tile', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  if (categories.length === 0) return null

  const buildHref = (catFilter: string) => {
    const p = new URLSearchParams()
    p.set('category', catFilter)
    if (brandQuery) p.set('brand', brandQuery)
    return `/shop?${p.toString()}`
  }

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="border-b py-12 sm:py-16 lg:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
              SHOP BY CATEGORY
            </p>
            <h2 className="font-heading mt-1.5 text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
              Curated Silhouettes
            </h2>
          </div>

          <Link
            href={brandQuery ? `/shop?brand=${encodeURIComponent(brandQuery)}` : '/shop'}
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold uppercase tracking-[0.16em] hover:underline"
          >
            All <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Mobile: Horizontal Swipeable Lookbook Rail (peek next card) | Desktop: 5-Column Editorial Strip */}
      <div className="mx-auto mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
          {categories.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              href={buildHref(cat.categoryFilter)}
              className="vv-cat-tile group relative aspect-[3/4] w-[62vw] max-w-[240px] shrink-0 snap-start overflow-hidden border lg:w-auto lg:max-w-none"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 42%, rgba(9,9,11,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#DFC48F]">
                  {cat.itemCountLabel}
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base sm:text-lg font-bold uppercase tracking-[-0.01em] leading-tight">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
