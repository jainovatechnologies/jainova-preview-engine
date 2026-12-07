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
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96)

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth + 180, 600)}`,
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
      className="relative overflow-hidden border-b py-14 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-elevated)',
      }}
    >
      {/* Editorial Section Header */}
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8A6925]">
            CURATED SHOWCASE · SCROLL TO EXPLORE
          </p>
          <h2 className="font-heading mt-2 text-3xl sm:text-5xl tracking-[0.02em]">
            18K Saudi &amp; 22K Signature Pieces
          </h2>
        </div>

        <Link
          href={`/shop${qs}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] underline-offset-4 hover:underline"
          style={{ color: '#0D5C63' }}
        >
          View All Jewellery <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Horizontal Glide Track (GSAP Pinned on Desktop, Smooth Touch Snap on Mobile) */}
      <div className="mt-10 overflow-x-auto lg:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-6 px-4 sm:px-6 lg:w-max lg:px-12 will-change-transform"
        >
          {brand.catalog.items.map((item, idx) => (
            <article
              key={item.id}
              className="group relative flex w-[285px] sm:w-[330px] shrink-0 snap-start flex-col border transition-colors duration-300 hover:border-[#C8A45D]"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {/* Macro Jewellery Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2EFE9]">
                <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </Link>

                {/* Top Hallmark & Weight Tag */}
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="bg-[#0D5C63]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                    {item.karat ?? '18K'} {item.weightGrams ? `· ${item.weightGrams}` : ''}
                  </span>
                  <span className="bg-white/90 px-2 py-0.5 text-[9px] font-bold tracking-widest text-[#111315]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Quick Reserve Hover Bar */}
                <button
                  type="button"
                  onClick={() => addItem(item, item.sizes?.[0] ?? 'Standard', true)}
                  className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 bg-[#0D5C63] py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#E6C98B]" />
                  Add to Bag
                </button>
              </div>

              {/* Clean Gallery Metadata */}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--badge-ink)' }}>
                  {item.category}
                </p>
                <Link
                  href={`/product/${item.slug}${qs}`}
                  className="font-heading mt-1.5 text-lg leading-snug tracking-wide hover:underline"
                >
                  {item.name}
                </Link>

                <div className="mt-auto pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base font-extrabold">
                      {formatPrice(item.price, 'AED')}
                    </span>
                    <span className="text-[10px] font-semibold" style={{ color: '#0D5C63' }}>
                      4 × {formatTabbyInstallment(item.price)} Tabby
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
