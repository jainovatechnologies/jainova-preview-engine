'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, ShieldCheck, MessageCircle, Clock } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl } from '@/lib/utils'

interface BrandStorySplitProps {
  brand: BrandConfig
}

export function BrandStorySplit({ brand }: BrandStorySplitProps) {
  const story = brand.story
  if (!story) return null

  const whatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hi ${brand.brand.name}, I'm planning to visit ${brand.brand.landmark}, ${brand.brand.city} or order prepaid online.`
  )

  return (
    <section
      id="showroom"
      className="border-t py-16 sm:py-24"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Editorial Imagery Collage */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="relative lg:col-span-6"
        >
          <div className="grid grid-cols-12 gap-4 items-end">
            <div
              className="col-span-8 aspect-[3/4] overflow-hidden border"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <img
                src={story.image}
                alt={`${brand.brand.name} flagship showroom`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-4 space-y-4">
              <div
                className="aspect-[3/4] overflow-hidden border"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <img
                  src={story.secondaryImage}
                  alt="Imported tailoring detail"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="border p-4"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--badge-ink)' }}>
                  Showroom
                </p>
                <p className="font-heading mt-1 text-xl leading-tight">{brand.brand.city}</p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {brand.brand.landmark}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <p
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: 'var(--badge-ink)' }}
          >
            {story.eyebrow}
          </p>
          <h2
            className="font-heading mt-3 text-3xl sm:text-5xl leading-[1.06]"
            style={{ color: 'var(--ink)' }}
          >
            {story.headline}
          </h2>

          <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {story.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Craftsmanship Highlights / Signature Perks */}
          <div
            className={`mt-8 grid gap-4 border-y py-6 ${
              brand.brand.perks ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            }`}
            style={{ borderColor: 'var(--border)' }}
          >
            {(brand.brand.perks ?? story.highlights).map((h) => (
              <div key={h.title}>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--badge-ink)' }} />
                  {h.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {h.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Verified Address & Direct CTA */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <p className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ink)' }}>
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {brand.brand.address}
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                {brand.brand.hours}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Book Store Visit
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
