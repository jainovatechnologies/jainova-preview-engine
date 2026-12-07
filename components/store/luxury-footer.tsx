'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { MapPin, Clock, MessageCircle, ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import type { ThemePreset } from '@/src/themes/presets'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

interface LuxuryFooterProps {
  brand: BrandConfig
  theme: ThemePreset
  brandQuery?: string | null
}

export function LuxuryFooter({ brand, theme, brandQuery }: LuxuryFooterProps) {
  const [contactInput, setContactInput] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactInput.trim()) return
    setSubscribed(true)
    setContactInput('')
  }

  const whatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hi ${brand.brand.name}, I'd like styling assistance / order support.`
  )

  return (
    <footer
      className="border-t"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
        color: 'var(--ink)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              {brand.brand.logo && (
                <img
                  src={brand.brand.logo}
                  alt={`${brand.brand.name} logo`}
                  className="h-10 w-10 rounded-xs border object-cover"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              )}
              <p className="font-heading text-xl font-bold uppercase tracking-[0.06em]">
                {brand.brand.name}
              </p>
            </div>
            <p
              className="mt-2 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {brand.brand.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {brand.brand.paymentNote}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" style={{ color: 'var(--badge-ink)' }} />
              <span>{brand.brand.policyLine}</span>
            </div>
          </div>

          {/* Column 2: Shop Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
              {brand.mode === 'clinic' ? 'Clinic' : 'Shop'}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {brand.mode === 'clinic' ? (
                <>
                  <li>
                    <Link href={appendQs('/#featured')} className="hover:underline">
                      Treatments
                    </Link>
                  </li>
                  <li>
                    <Link href={appendQs('/#appointment-desk')} className="hover:underline">
                      Book Slot
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href={appendQs('/shop')} className="hover:underline">
                      All Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link href={appendQs('/shop?category=Outerwear')} className="hover:underline">
                      Imported Suede
                    </Link>
                  </li>
                  <li>
                    <Link href={appendQs('/shop?category=Signature')} className="hover:underline">
                      Korean Leather
                    </Link>
                  </li>
                  <li>
                    <Link href={appendQs('/shop?category=Knitwear')} className="hover:underline">
                      Knit Sweaters
                    </Link>
                  </li>
                  <li>
                    <Link href={appendQs('/checkout')} className="hover:underline">
                      Prepaid Checkout
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Column 3: Flagship Showroom & WhatsApp */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
              Flagship Store
            </p>
            <div className="mt-4 space-y-3 text-sm" style={{ color: 'var(--ink-muted)' }}>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--ink)' }} />
                <span>{brand.brand.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--ink)' }} />
                <span>{brand.brand.hours}</span>
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp: {brand.brand.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Column 4: Drop Alert / Newsletter */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
              Private Drop Alerts
            </p>
            <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Get early WhatsApp / email access before new Korean &amp; imported lots sell out at{' '}
              {brand.brand.city}.
            </p>

            {subscribed ? (
              <div
                className={cn(
                  'mt-4 flex items-center gap-2 border px-3.5 py-3 text-xs font-semibold',
                  theme.classes.buttonRadius
                )}
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--badge-bg)',
                  color: 'var(--badge-ink)',
                }}
              >
                <Check className="h-4 w-4" />
                You&apos;re on the VIP Drop List.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Email or WhatsApp number"
                  className={cn(
                    'w-full border px-3 py-2.5 text-xs outline-none',
                    theme.classes.buttonRadius
                  )}
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink)',
                  }}
                />
                <button
                  type="submit"
                  className={cn(
                    'shrink-0 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider',
                    theme.classes.buttonRadius
                  )}
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar + Jainova Credit */}
        <div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-center sm:flex-row sm:text-left"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            © {new Date().getFullYear()} {brand.brand.name}. All rights reserved · Pan-India
            Prepaid Delivery.
          </p>

          <a
            href="https://www.jainovatechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-wide transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg)',
              color: 'var(--ink-muted)',
            }}
          >
            <span>Preview crafted by</span>
            <strong style={{ color: 'var(--ink)' }}>Jainova Technologies</strong>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  )
}
