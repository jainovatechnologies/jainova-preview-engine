'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowDown } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'

gsap.registerPlugin(ScrollTrigger)

interface VvHeroProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function VvHero({ brand, brandQuery }: VvHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const watermarkRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vv-hero-line', {
        yPercent: 115,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        delay: 0.2,
        ease: 'power4.out',
        clearProps: 'transform',
      })

      gsap.from('.vv-hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.45,
        ease: 'power3.out',
      })

      if (imgRef.current && sectionRef.current) {
        gsap.to(imgRef.current, {
          scale: 1.18,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (watermarkRef.current && sectionRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: -14,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1,
          },
        })
      }

      if (contentRef.current && sectionRef.current) {
        gsap.to(contentRef.current, {
          y: -60,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#09090B] text-[#FAF9F7]"
    >
      {/* Full-Bleed Editorial Menswear Campaign Visual with Scroll Scrub Zoom */}
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src={brand.hero.image}
          alt={brand.hero.imageAlt}
          className="h-full w-full object-cover object-top will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.48) 0%, rgba(9,9,11,0.16) 42%, rgba(9,9,11,0.92) 100%)',
          }}
        />
      </div>

      {/* Monumental Full Brand Watermark — Fits 100% Width Without Cutting Off */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[20%] flex select-none justify-center px-3 opacity-[0.11]"
      >
        <span className="font-heading whitespace-nowrap text-center text-[10.8vw] font-extrabold uppercase tracking-[0.04em] text-white">
          VIDESHI VASTRA
        </span>
      </div>

      {/* Bottom-Anchored Editorial Typography + CTAs */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="vv-hero-fade inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-[#DFC48F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFC48F]" />
              {brand.hero.eyebrow}
            </p>

            <h1 className="font-heading mt-3 text-[2.75rem] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-[5.5rem]">
              <span className="block overflow-hidden">
                <span className="vv-hero-line block">SEOUL CUTS.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="vv-hero-line block text-white/75">WINTER &apos;26 DROP.</span>
              </span>
            </h1>

            <p className="vv-hero-fade mt-4 max-w-lg text-xs sm:text-sm font-medium leading-relaxed text-white/80">
              {brand.hero.subheadline}
            </p>

            <div className="vv-hero-fade mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={appendQs('/shop')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#FAF9F7] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#09090B] transition-transform hover:scale-[1.02]"
              >
                Shop Winter Drop
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#story-stage"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-white/35 bg-black/30 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                Experience The Story
              </a>
            </div>
          </div>

          {/* Right: Editorial Chapter Cue (Desktop) */}
          <div className="vv-hero-fade hidden lg:flex lg:col-span-4 flex-col items-end text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#DFC48F]">
              CHAPTER 01 / 04
            </p>
            <p className="mt-1 text-xs text-white/70">
              Scroll to unveil the imported suede, Korean leather &amp; winter tailoring story.
            </p>
            <a
              href="#story-stage"
              className="mt-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[#DFC48F] hover:text-[#DFC48F]"
              aria-label="Scroll to story"
            >
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
