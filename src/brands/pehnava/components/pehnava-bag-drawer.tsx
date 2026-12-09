'use client'

import React, { useEffect, useState } from 'react'
import { Minus, Plus, ShoppingBag, Truck, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { PEHNAVA_INFO, type PehnavaProduct } from '../pehnava-data'
import { usePehnavaTheme } from './pehnava-theme-context'

export interface PehnavaBagItem {
  key: string
  product: PehnavaProduct
  size: string
  qty: number
}

interface PehnavaBagDrawerProps {
  open: boolean
  items: PehnavaBagItem[]
  onUpdateQty: (key: string, delta: number) => void
  onClose: () => void
}

export function PehnavaBagDrawer({ open, items, onUpdateQty, onClose }: PehnavaBagDrawerProps) {
  const { setLocked } = usePehnavaTheme()
  const [customerName, setCustomerName] = useState('')
  const [city, setCity] = useState('')
  const [deliveryMode, setDeliveryMode] = useState<'shipping' | 'pickup'>('shipping')
  const [paymentMode, setPaymentMode] = useState<'UPI Prepaid' | 'Cash on Delivery'>('UPI Prepaid')

  // Strict scroll lock: eliminates background scrolling & double scrollbars
  useEffect(() => {
    setLocked(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setLocked(false)
    }
  }, [open, onClose, setLocked])

  if (!open) return null

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const freeShippingRemaining = Math.max(0, PEHNAVA_INFO.freeShippingAbove - subtotal)
  const shippingFee =
    deliveryMode === 'pickup' || subtotal === 0 || subtotal >= PEHNAVA_INFO.freeShippingAbove ? 0 : 99
  const grandTotal = subtotal + shippingFee

  const orderMsg =
    items.length > 0
      ? [
          'Namaste Pehnava Pure Ethnicity! I would like to place an online order:',
          `• Name: ${customerName.trim() || 'Shopper'}`,
          city.trim() ? `• City / Address: ${city.trim()}` : null,
          `• Delivery: ${deliveryMode === 'pickup' ? 'In-Store Pickup (Johari Bazar / Pacific Mall)' : 'Pan-India Express Shipping'}`,
          `• Payment Preference: ${paymentMode}`,
          '',
          'Items:',
          ...items.map(
            (i) => `• ${i.product.name} (${i.size}) × ${i.qty} = ₹${(i.product.price * i.qty).toLocaleString('en-IN')}`
          ),
          '',
          `• Total: ₹${grandTotal.toLocaleString('en-IN')} ${shippingFee === 0 ? '(Free Shipping)' : '(incl. ₹99 shipping)'}`,
        ]
          .filter((l) => l !== null)
          .join('\n')
      : 'Namaste Pehnava Pure Ethnicity! I would love to inquire about your latest handcrafted juttis & bangle stacks.'

  const waUrl = buildWhatsAppUrl(PEHNAVA_INFO.phoneRaw, orderMsg)

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Pehnava Shopping Bag"
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{ backgroundColor: 'var(--ph-bg)', color: 'var(--ph-ink)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--ph-border)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-pink)' }}>
              Transparent Fixed Pricing
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold">Your Pehnava Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--ph-border-strong)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Strip */}
        <div
          className="flex shrink-0 items-center gap-2 border-b px-6 py-2.5 text-xs font-semibold"
          style={{
            borderColor: 'var(--ph-border)',
            backgroundColor: 'var(--ph-pink-soft)',
            color: 'var(--ph-pink)',
          }}
        >
          <Truck className="h-4 w-4 shrink-0" />
          {freeShippingRemaining === 0 && subtotal > 0 ? (
            <span>You unlocked FREE Pan-India Express Shipping!</span>
          ) : (
            <span>
              Add ₹{(subtotal === 0 ? PEHNAVA_INFO.freeShippingAbove : freeShippingRemaining).toLocaleString('en-IN')} more for FREE Pan-India Shipping
            </span>
          )}
        </div>

        {/* Single Isolated Scroll Body */}
        <div data-lenis-prevent className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5">
          {items.length === 0 ? (
            <div
              className="rounded-3xl border p-8 text-center"
              style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-surface)' }}
            >
              <ShoppingBag className="mx-auto h-8 w-8 opacity-40" />
              <p className="mt-3 text-sm font-bold">Your bag is currently empty</p>
              <p className="mt-1 text-xs" style={{ color: 'var(--ph-ink-muted)' }}>
                Pick your size on any handcrafted jutti, bridal mule, or bangle stack to add it here.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-full px-5 py-2.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3.5 rounded-2xl border p-3"
                    style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-surface)' }}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">{item.product.name}</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
                        Size: <strong>{item.size}</strong>
                      </p>
                      <p className="mt-1 text-xs font-extrabold" style={{ color: 'var(--ph-pink)' }}>
                        ₹{(item.product.price * item.qty).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-bold"
                      style={{ borderColor: 'var(--ph-border-strong)' }}
                    >
                      <button type="button" onClick={() => onUpdateQty(item.key, -1)} aria-label="Decrease">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onUpdateQty(item.key, 1)} aria-label="Increase">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery & Payment Options */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('shipping')}
                    className="rounded-xl border px-3 py-2 text-xs font-bold"
                    style={{
                      borderColor: deliveryMode === 'shipping' ? 'var(--ph-pink)' : 'var(--ph-border)',
                      backgroundColor: deliveryMode === 'shipping' ? 'var(--ph-pink-soft)' : 'var(--ph-surface)',
                      color: deliveryMode === 'shipping' ? 'var(--ph-pink)' : 'var(--ph-ink)',
                    }}
                  >
                    Pan-India Shipping
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('pickup')}
                    className="rounded-xl border px-3 py-2 text-xs font-bold"
                    style={{
                      borderColor: deliveryMode === 'pickup' ? 'var(--ph-pink)' : 'var(--ph-border)',
                      backgroundColor: deliveryMode === 'pickup' ? 'var(--ph-pink-soft)' : 'var(--ph-surface)',
                      color: deliveryMode === 'pickup' ? 'var(--ph-pink)' : 'var(--ph-ink)',
                    }}
                  >
                    Jaipur Store Pickup
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(['UPI Prepaid', 'Cash on Delivery'] as const).map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPaymentMode(pm)}
                      className="rounded-xl border px-3 py-2 text-xs font-bold"
                      style={{
                        borderColor: paymentMode === pm ? 'var(--ph-teal)' : 'var(--ph-border)',
                        backgroundColor: paymentMode === pm ? 'rgba(0,123,138,0.1)' : 'var(--ph-surface)',
                        color: paymentMode === pm ? 'var(--ph-teal)' : 'var(--ph-ink)',
                      }}
                    >
                      {pm}
                    </button>
                  ))}
                </div>

                <input
                  id="ph-cust-name"
                  name="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--ph-border-strong)',
                    backgroundColor: 'var(--ph-surface)',
                    color: 'var(--ph-ink)',
                  }}
                />
                <input
                  id="ph-cust-city"
                  name="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City & Pin Code (e.g. Jaipur 302003 / Mumbai)"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--ph-border-strong)',
                    backgroundColor: 'var(--ph-surface)',
                    color: 'var(--ph-ink)',
                  }}
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        <div
          className="shrink-0 border-t p-5"
          style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-surface)' }}
        >
          {items.length > 0 && (
            <div className="mb-4 space-y-1.5 text-xs">
              <div className="flex justify-between" style={{ color: 'var(--ph-ink-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between" style={{ color: 'var(--ph-ink-muted)' }}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
              </div>
              <div className="flex justify-between border-t pt-2 text-sm font-extrabold" style={{ borderColor: 'var(--ph-border)' }}>
                <span>Total</span>
                <span style={{ color: 'var(--ph-pink)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          )}

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-sm font-bold transition-opacity hover:opacity-95"
            style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{items.length > 0 ? 'Complete Order on WhatsApp' : 'Chat on WhatsApp'}</span>
          </a>
          <p className="mt-2.5 text-center text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
            Direct to Pehnava Flagship ({PEHNAVA_INFO.phoneDisplay}) · Johari Bazar #168
          </p>
        </div>
      </div>
    </div>
  )
}
