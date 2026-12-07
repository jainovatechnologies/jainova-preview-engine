'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown, MapPin } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { cn } from '@/lib/utils'

interface EditorialHeroProps {
  brand: BrandConfig
  brandQuery?: string | null
  onOpenIgDemo?: () => void
}

export function EditorialHero({ brand, brandQuery, onOpenIgDemo }: EditorialHeroProps) {
  const isClinic = brand.mode === 'clinic'
  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  return (
    <section
      className="relative flex min-h-[86vh] items-center overflow-hidden border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p
            className="inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--badge-bg)',
              color: 'var(--badge-ink)',
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--badge-ink)' }} />
            {brand.hero.eyebrow}
          </p>

          <h1
            className="font-heading mt-6 text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]"
            style={{ color: 'var(--ink)' }}
          >
            {brand.hero.headline}
            <br />
            <span className="font-medium opacity-75">{brand.hero.headlineHighlight}</span>
          </h1>

          <p
            className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--ink-muted)' }}
          >
            {brand.hero.subheadline}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={isClinic ? appendQs('/#appointment-desk') : appendQs('/shop')}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] transition-all hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {brand.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={isClinic ? '#featured' : '#lookbook'}
              className="inline-flex items-center gap-2 border px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:opacity-80"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              {brand.hero.secondaryCta}
            </a>
          </div>

          {/* 3 Editorial Metrics */}
          <div
            className="mt-10 grid grid-cols-3 gap-6 border-t pt-6"
            style={{ borderColor: 'var(--border)' }}
          >
            {brand.hero.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--ink)' }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Full-Bleed Editorial Campaign Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div
            className="relative aspect-[4/5] w-full overflow-hidden border"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface-elevated)',
            }}
          >
            <img
              src={brand.hero.image}
              alt={brand.hero.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 p-6"
              style={{
                background:
                  'linear-gradient(to top, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.35) 55%, transparent 100%)',
              }}
            >
              <div className="flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#DFC48F]">
                    {brand.brand.categoryBadge}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-white/90">
                    <MapPin className="h-3.5 w-3.5 text-[#DFC48F]" />
                    {brand.brand.landmark}, {brand.brand.city}
                  </p>
                </div>
                <span className="border border-white/30 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-xs">
                  {brand.mode === 'jewellery'
                    ? '18K · 22K'
                    : brand.catalog.items[0]?.sizes?.includes('4XL')
                      ? 'S – 4XL'
                      : 'M – XXL'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href={isClinic ? '#featured' : '#collections'}
        aria-label="Scroll to explore"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className={cn(
          'hidden lg:inline-flex absolute bottom-5 left-1/2 -translate-x-1/2 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] opacity-60 hover:opacity-100'
        )}
        style={{ color: 'var(--ink)' }}
      >
        Scroll <ArrowDown className="h-3 w-3" />
      </motion.a>
    </section>
  )
}
