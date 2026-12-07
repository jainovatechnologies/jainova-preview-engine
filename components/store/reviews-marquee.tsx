'use client'

import React from 'react'
import { Star, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl } from '@/lib/utils'

interface ReviewsMarqueeProps {
  brand: BrandConfig
  onOpenIgDemo?: () => void
}

export function ReviewsMarquee({ brand, onOpenIgDemo }: ReviewsMarqueeProps) {
  const reviews = brand.reviews

  const conciergeUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hi ${brand.brand.name} Stylist 👋 I'd like help choosing the right size (M–XXL) for an imported jacket/sweater.`
  )

  return (
    <section
      className="border-t py-16 sm:py-20"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface-elevated)',
      }}
    >
      {reviews && reviews.items.length > 0 && (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: 'var(--badge-ink)' }}
                >
                  {reviews.eyebrow}
                </p>
                <h2 className="font-heading mt-2 text-3xl sm:text-5xl" style={{ color: 'var(--ink)' }}>
                  {reviews.title}
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
                {reviews.ratingSummary}
              </p>
            </div>
          </div>

          {/* Infinite Smooth Reviews Marquee */}
          <div className="mt-10 overflow-hidden">
            <div className="animate-marquee flex gap-5 px-4">
              {[...reviews.items, ...reviews.items].map((rev, idx) => (
                <article
                  key={`${rev.id}-${idx}`}
                  className="w-[320px] sm:w-[370px] shrink-0 border p-6"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#B8863B]">
                      {Array.from({ length: rev.rating }).map((_, s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider opacity-70">
                      <ShieldCheck className="h-3 w-3" />
                      {rev.verifiedLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                    &ldquo;{rev.quote}&rdquo;
                  </p>

                  <div className="mt-5 border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-xs font-bold">{rev.name}</p>
                    <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {rev.city} · {rev.item}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </>
      )}

      {/* WhatsApp Styling Concierge Banner */}
      <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col items-start justify-between gap-6 border p-7 sm:p-10 lg:flex-row lg:items-center"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface)',
          }}
        >
          <div className="max-w-2xl">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: 'var(--badge-ink)' }}
            >
              {brand.mode === 'jewellery'
                ? 'WHATSAPP JEWELLERY CONCIERGE · DUBAI'
                : 'WHATSAPP STYLING & ORDER CONCIERGE'}
            </p>
            <h3 className="font-heading mt-2 text-2xl sm:text-4xl">
              {brand.mode === 'jewellery'
                ? 'Want today’s live gold price, gram weight, or custom ring sizing? Message our Al Karama specialists.'
                : 'Unsure about your exact size? Get live garment measurements on WhatsApp in 2 minutes.'}
            </h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
              Direct from our {brand.brand.landmark} team · {brand.brand.whatsappDisplay}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            {brand.igCommentDm?.enabled && onOpenIgDemo && (
              <button
                type="button"
                onClick={onOpenIgDemo}
                className="inline-flex items-center gap-2 border px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Sparkles className="h-4 w-4" />
                IG Auto-DM Demo
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
