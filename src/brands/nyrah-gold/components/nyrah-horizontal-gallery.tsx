'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { useCart } from '@/components/cart-context'
import { formatPrice, formatTabbyInstallment } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface NyrahHorizontalGalleryProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahHorizontalGallery({ brand, brandQuery }: NyrahHorizontalGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const { addItem } = useCart()

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120)

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 180, 640)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden border-b py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      {/* Editorial Header */}
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6925]">
            SIGNATURE CURATION · SCROLL TO EXPLORE
          </p>
          <h2 className="font-heading mt-2.5 text-3xl sm:text-5xl font-medium tracking-[0.04em]">
            18K Saudi &amp; 22K Fine Gold
          </h2>
        </div>

        <Link
          href={`/shop${qs}`}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] underline-offset-4 hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          View Complete Catalog <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Museum-Grade Borderless Studio Plinth Track */}
      <div className="mt-12 overflow-x-auto lg:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-8 px-5 sm:px-8 lg:w-max lg:px-14 will-change-transform"
        >
          {brand.catalog.items.map((item) => (
            <article key={item.id} className="group flex w-[280px] sm:w-[340px] shrink-0 snap-start flex-col">
              {/* Clean Studio Plinth — ZERO Cluttered Badges Covering the Jewellery */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE5]">
                <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => addItem(item, item.sizes?.[0] ?? 'Standard', true)}
                  className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-center gap-2 bg-[#0D5C63]/95 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#E6C98B]" />
                  Add to Bag
                </button>
              </div>

              {/* Quiet Cartier-Style Typography Underneath */}
              <div className="mt-4 flex flex-col">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
                  {item.karat ?? '18K Saudi'}{item.weightGrams ? ` · ${item.weightGrams}` : ''}
                </p>
                <Link
                  href={`/product/${item.slug}${qs}`}
                  className="font-heading mt-1.5 text-lg leading-snug tracking-[0.02em] hover:underline"
                >
                  {item.name}
                </Link>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold tracking-wide">
                    {formatPrice(item.price, 'AED')}
                  </span>
                  <span className="text-[10px] tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                    4 × {formatTabbyInstallment(item.price)} Tabby
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
