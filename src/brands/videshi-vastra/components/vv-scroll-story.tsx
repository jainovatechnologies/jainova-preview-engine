'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { useCart } from '@/components/cart-context'
import { formatPrice } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface VvScrollStoryProps {
  brand: BrandConfig
  brandQuery?: string | null
}

const STORY_CHAPTERS = [
  {
    num: '01',
    eyebrow: 'CHAPTER 01 · TEXTURE',
    title: 'BRUSHED IMPORTED SUEDE',
    copy: '420 GSM velvet-matte micro-suede with breathable Bemberg satin lining — engineered for sharp Jaipur winter nights without bulk.',
    slug: 'premium-imported-suede-jacket',
    price: 2299,
    tag: 'WTP VIRAL REEL DROP',
    image:
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1100&q=88',
  },
  {
    num: '02',
    eyebrow: 'CHAPTER 02 · SILHOUETTE',
    title: 'SEOUL CROPPED LEATHER',
    copy: 'Architectural boxy Korean shoulders, matte-grain finish, and custom tonal hardware — zero cheap shine, pure editorial proportion.',
    slug: 'imported-korean-cropped-jacket',
    price: 2499,
    tag: 'SIGNATURE M – XXL',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1100&q=88',
  },
  {
    num: '03',
    eyebrow: 'CHAPTER 03 · LAYERING',
    title: 'HEAVYWEIGHT KNIT & MELTON',
    copy: '7-gauge dropped-shoulder Seoul knits and 580 GSM longline winter overcoats built for effortless layering from Dubai Bazar to Delhi.',
    slug: 'premium-winter-overcoat',
    price: 2499,
    tag: 'WINTER TAILORING',
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1100&q=88',
  },
]

export function VvScrollStory({ brand, brandQuery }: VvScrollStoryProps) {
  const stageRef = useRef<HTMLElement | null>(null)
  const img2Ref = useRef<HTMLDivElement | null>(null)
  const img3Ref = useRef<HTMLDivElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const [activeChapter, setActiveChapter] = useState(0)
  const { addItem } = useCart()

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=320%',
          pin: true,
          scrub: 1.2,
          onUpdate: (self) => {
            const p = self.progress
            if (p < 0.34) setActiveChapter(0)
            else if (p < 0.68) setActiveChapter(1)
            else setActiveChapter(2)
          },
        },
      })

      if (img2Ref.current) {
        tl.fromTo(
          img2Ref.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' },
          0.15
        )
      }

      if (img3Ref.current) {
        tl.fromTo(
          img3Ref.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' },
          1.25
        )
      }

      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0.12 },
          { scaleX: 1, duration: 2.25, ease: 'none' },
          0
        )
      }
    })

    return () => mm.revert()
  }, [])

  const current = STORY_CHAPTERS[activeChapter]
  const matchedProduct = brand.catalog.items.find((i) => i.slug === current.slug)

  return (
    <section
      id="story-stage"
      ref={stageRef}
      className="relative overflow-hidden bg-[#0A0A0C] text-[#FAF9F7]"
    >
      {/* Desktop: Pinned Full-Screen 3-Act Curtain-Wipe Storytelling Stage */}
      <div className="hidden lg:grid min-h-screen grid-cols-12 items-center">
        {/* Left: Layered Curtain-Wipe Lookbook Photography */}
        <div className="relative col-span-6 h-screen overflow-hidden bg-[#111114]">
          {/* Chapter 1 Base */}
          <div className="absolute inset-0">
            <img
              src={STORY_CHAPTERS[0].image}
              alt={STORY_CHAPTERS[0].title}
              className="h-full w-full object-cover object-top"
            />
          </div>
          {/* Chapter 2 Curtain Wipe */}
          <div
            ref={img2Ref}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          >
            <img
              src={STORY_CHAPTERS[1].image}
              alt={STORY_CHAPTERS[1].title}
              className="h-full w-full object-cover object-top"
            />
          </div>
          {/* Chapter 3 Curtain Wipe */}
          <div
            ref={img3Ref}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          >
            <img
              src={STORY_CHAPTERS[2].image}
              alt={STORY_CHAPTERS[2].title}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-8 left-8 z-10 flex items-center gap-3">
            <span className="border border-[#DFC48F]/60 bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFC48F] backdrop-blur-xs">
              {current.tag}
            </span>
            <span className="text-xs font-bold tracking-widest text-white/80">
              {current.num} / 03
            </span>
          </div>
        </div>

        {/* Right: Synchronized Editorial Narrative */}
        <div className="col-span-6 flex h-screen flex-col justify-between px-12 py-14 xl:px-16">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.26em] text-white/45">
            <span>THE WINTER &apos;26 STORY</span>
            <span>SCROLL TO ADVANCE</span>
          </div>

          <div className="my-auto max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#DFC48F]">
              {current.eyebrow}
            </p>
            <h2 className="font-heading mt-3 text-5xl xl:text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              {current.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">{current.copy}</p>

            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-heading text-3xl font-extrabold">
                {formatPrice(current.price, 'INR')}
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-white/50">
                Sizes M – XXL · Prepaid Express
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/product/${current.slug}${qs}`}
                className="inline-flex items-center gap-2 bg-[#FAF9F7] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#09090B] transition-opacity hover:opacity-90"
              >
                Inspect Piece <ArrowUpRight className="h-4 w-4" />
              </Link>
              {matchedProduct && (
                <button
                  type="button"
                  onClick={() => addItem(matchedProduct, 'L', true, matchedProduct.colors?.[0])}
                  className="inline-flex items-center gap-2 border border-white/30 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#DFC48F] hover:text-[#DFC48F]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Quick Add (L)
                </button>
              )}
            </div>
          </div>

          {/* Live Scroll Progress Track */}
          <div>
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
              {STORY_CHAPTERS.map((ch, idx) => (
                <span
                  key={ch.num}
                  className={idx === activeChapter ? 'text-[#DFC48F]' : 'opacity-50'}
                >
                  {ch.num} {ch.title.split(' ')[0]}
                </span>
              ))}
            </div>
            <div className="mt-2.5 h-[2px] w-full bg-white/15">
              <div
                ref={progressBarRef}
                className="h-full origin-left bg-[#DFC48F]"
                style={{ transform: 'scaleX(0.12)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: 60fps Interactive Chapter Switcher + Curtain Preview (Zero Scroll-Trap) */}
      <div className="px-4 py-14 lg:hidden">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#DFC48F]">
          THE WINTER &apos;26 STORY
        </p>
        <h2 className="font-heading mt-1.5 text-2xl font-extrabold uppercase tracking-[-0.03em]">
          3 Signature Silhouettes
        </h2>

        {/* Tap Chapters */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          {STORY_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.num}
              type="button"
              onClick={() => setActiveChapter(idx)}
              className="border px-2 py-2.5 text-center text-[10px] font-bold uppercase tracking-[0.14em] transition-colors"
              style={{
                borderColor: activeChapter === idx ? '#DFC48F' : 'rgba(255,255,255,0.18)',
                backgroundColor: activeChapter === idx ? 'rgba(223,196,143,0.14)' : 'transparent',
                color: activeChapter === idx ? '#DFC48F' : 'rgba(255,255,255,0.7)',
              }}
            >
              {ch.num} · {ch.title.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-hidden border border-white/15 bg-[#121216]">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={current.image}
              alt={current.title}
              className="h-full w-full object-cover object-top transition-all duration-500"
            />
            <span className="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#DFC48F]">
              {current.tag}
            </span>
          </div>
          <div className="p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFC48F]">
              {current.eyebrow}
            </p>
            <h3 className="font-heading mt-1 text-2xl font-extrabold uppercase tracking-[-0.02em]">
              {current.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/75">{current.copy}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-extrabold">{formatPrice(current.price, 'INR')}</span>
              <Link
                href={`/product/${current.slug}${qs}`}
                className="inline-flex items-center gap-1.5 bg-[#FAF9F7] px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#09090B]"
              >
                Inspect <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
