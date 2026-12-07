'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl } from '@/lib/utils'

interface NyrahFooterProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function NyrahFooter({ brand, brandQuery }: NyrahFooterProps) {
  const appendQs = (path: string) => {
    if (!brandQuery) return path
    return path.includes('?')
      ? `${path}&brand=${encodeURIComponent(brandQuery)}`
      : `${path}?brand=${encodeURIComponent(brandQuery)}`
  }

  const whatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like to inquire about your 18K & 22K collections.`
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
          {/* Maison Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              {brand.brand.logo && (
                <img
                  src={brand.brand.logo}
                  alt="Nyrah Gold & Diamonds"
                  className="h-11 w-11 rounded-full border border-[#C8A45D] object-cover"
                />
              )}
              <div>
                <p className="font-heading text-2xl font-semibold tracking-[0.22em]">NYRAH</p>
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#8A6925]">
                  GOLD &amp; DIAMONDS TRADING LLC
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
              {brand.brand.paymentNote}
            </p>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ink-muted)' }}>
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={appendQs('/shop')} className="hover:underline">
                  All Fine Jewellery
                </Link>
              </li>
              <li>
                <Link href={appendQs('/shop?category=Necklaces')} className="hover:underline">
                  18K Saudi Necklaces
                </Link>
              </li>
              <li>
                <Link href={appendQs('/shop?category=Rings')} className="hover:underline">
                  Ultra-Light 18K Rings
                </Link>
              </li>
              <li>
                <Link href={appendQs('/shop?category=Bracelets')} className="hover:underline">
                  18K Charm Bracelets
                </Link>
              </li>
              <li>
                <Link href={appendQs('/checkout')} className="hover:underline">
                  UAE Checkout (Tabby / Card)
                </Link>
              </li>
            </ul>
          </div>

          {/* Al Karama Showroom */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ink-muted)' }}>
              Dubai Flagship Showroom
            </p>
            <div className="mt-4 space-y-3 text-sm" style={{ color: 'var(--ink-muted)' }}>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
                <span>{brand.brand.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C63]" />
                <span>{brand.brand.hours}</span>
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold hover:underline"
                style={{ color: 'var(--ink)' }}
              >
                <MessageCircle className="h-4 w-4 text-[#0D5C63]" />
                WhatsApp: {brand.brand.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Bar + Jainova Technologies Credit */}
        <div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-center sm:flex-row sm:text-left"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            © {new Date().getFullYear()} Nyrah Gold &amp; Diamonds · Al Karama, Dubai, UAE.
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
            <ArrowUpRight className="h-3 w-3 text-[#C8A45D]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
