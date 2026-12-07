'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Truck,
  MessageCircle,
} from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import type { ThemePreset } from '@/src/themes/presets'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, cn, formatPrice } from '@/lib/utils'

interface CartDrawerProps {
  brand: BrandConfig
  theme: ThemePreset
  brandQuery?: string | null
}

export function CartDrawer({ brand, theme, brandQuery }: CartDrawerProps) {
  const { lines, isOpen, closeCart, updateQty, removeLine, subtotal, totalCount } = useCart()

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeCart])

  if (!isOpen) return null

  const currency = brand.brand.currency ?? 'INR'
  const threshold = brand.brand.freeShippingThreshold ?? 2999
  const remaining = Math.max(0, threshold - subtotal)
  const progressPct = Math.min(100, Math.round((subtotal / threshold) * 100))

  const checkoutHref = brandQuery
    ? `/checkout?brand=${encodeURIComponent(brandQuery)}`
    : '/checkout'
  const shopHref = brandQuery ? `/shop?brand=${encodeURIComponent(brandQuery)}` : '/shop'

  const quickWaMsg = [
    `Hello ${brand.brand.name} 👋`,
    `I'd like to confirm my order:`,
    ...lines.map(
      (l, i) =>
        `${i + 1}. ${l.item.name} (${l.size}) x${l.quantity} — ${formatPrice(
          l.item.price * l.quantity,
          currency
        )}`
    ),
    `Subtotal: ${formatPrice(subtotal, currency)}`,
  ].join('\n')

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={closeCart}
    >
      <aside
        className="relative flex h-full w-full max-w-[440px] flex-col border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border-strong)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4" />
            <h2 className="font-heading text-2xl">
              Your Bag <span className="text-base opacity-60">({totalCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-opacity hover:opacity-75"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Insured Pan-India Shipping Progress Bar */}
        <div
          className="border-b px-5 py-3"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-elevated)' }}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" />
              {remaining === 0
                ? brand.mode === 'jewellery'
                  ? 'Free Next-Day Insured UAE Delivery Unlocked!'
                  : 'Free Insured Pan-India Express Shipping Unlocked!'
                : `Add ${formatPrice(remaining, currency)} more for Free Express Shipping`}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--border-strong)' }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                backgroundColor: 'var(--accent)',
              }}
            />
          </div>
        </div>

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-14 text-center">
              <ShoppingBag className="h-10 w-10 opacity-25" />
              <p className="font-heading mt-4 text-2xl">Your shopping bag is empty</p>
              <p className="mt-1.5 max-w-xs text-xs" style={{ color: 'var(--ink-muted)' }}>
                Explore our imported Korean outerwear, suede jackets, and heavyweight knits.
              </p>
              <Link
                href={shopHref}
                onClick={closeCart}
                className={cn(
                  'mt-6 inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em]',
                  theme.classes.buttonRadius
                )}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                Explore Shop <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {lines.map((line) => (
                <div
                  key={line.key}
                  className={cn('flex gap-3.5 border p-3', theme.classes.cardRadius)}
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <Link
                    href={`/product/${line.item.slug}${brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''}`}
                    onClick={closeCart}
                    className="shrink-0"
                  >
                    <img
                      src={line.item.image}
                      alt={line.item.name}
                      className="h-24 w-20 object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${line.item.slug}${brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''}`}
                        onClick={closeCart}
                        className="truncate text-sm font-semibold hover:underline"
                      >
                        {line.item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label="Remove item"
                        className="opacity-45 hover:opacity-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      Size: <strong style={{ color: 'var(--ink)' }}>{line.size}</strong>
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span className="text-sm font-bold">
                        {formatPrice(line.item.price * line.quantity, currency)}
                      </span>

                      <div
                        className="inline-flex items-center border"
                        style={{ borderColor: 'var(--border-strong)' }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQty(line.key, -1)}
                          className="px-2 py-1 hover:opacity-70"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(line.key, 1)}
                          className="px-2 py-1 hover:opacity-70"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {lines.length > 0 && (
          <div
            className="border-t px-5 py-4 space-y-2.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Subtotal (Prepaid)
              </span>
              <span className="text-lg font-extrabold">{formatPrice(subtotal, currency)}</span>
            </div>

            <Link
              href={checkoutHref}
              onClick={closeCart}
              className={cn(
                'flex w-full items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90',
                theme.classes.buttonRadius
              )}
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={buildWhatsAppUrl(brand.brand.whatsappDigits, quickWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'flex w-full items-center justify-center gap-2 border py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-80',
                theme.classes.buttonRadius
              )}
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Instant WhatsApp Order
            </a>
          </div>
        )}
      </aside>
    </div>
  )
}
