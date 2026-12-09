'use client'

import React, { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from 'lucide-react'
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
  onClearBag: () => void
  onClose: () => void
}

export function PehnavaBagDrawer({
  open,
  items,
  onUpdateQty,
  onClearBag,
  onClose,
}: PehnavaBagDrawerProps) {
  const { setLocked } = usePehnavaTheme()
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [pincode, setPincode] = useState('')
  const [deliveryMode, setDeliveryMode] = useState<'shipping' | 'pickup'>('shipping')
  const [paymentMode, setPaymentMode] = useState<'UPI / Card (Razorpay)' | 'Cash on Delivery'>(
    'UPI / Card (Razorpay)'
  )
  const [couponApplied, setCouponApplied] = useState(false)
  const [orderId, setOrderId] = useState('')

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

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag')
    }
  }, [open, step])

  if (!open) return null

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0
  const discountedSubtotal = Math.max(0, subtotal - discount)
  const freeShippingRemaining = Math.max(0, PEHNAVA_INFO.freeShippingAbove - discountedSubtotal)
  const shippingFee =
    deliveryMode === 'pickup' || discountedSubtotal === 0 || discountedSubtotal >= PEHNAVA_INFO.freeShippingAbove
      ? 0
      : 99
  const grandTotal = discountedSubtotal + shippingFee

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const randomId = `PEH-${Math.floor(100000 + Math.random() * 900000)}`
    setOrderId(randomId)
    setStep('confirmed')
    onClearBag()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Pehnava Shopping Bag and Checkout"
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
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="flex h-8 w-8 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--ph-border-strong)' }}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-pink)' }}>
                {step === 'bag'
                  ? 'Step 1 of 2 · Shopping Bag'
                  : step === 'checkout'
                    ? 'Step 2 of 2 · Secure Checkout'
                    : 'Order Confirmed'}
              </p>
              <h2 className="mt-0.5 text-lg font-extrabold">
                {step === 'bag'
                  ? 'Your Pehnava Bag'
                  : step === 'checkout'
                    ? 'Shipping & Payment'
                    : 'Thank You for Ordering!'}
              </h2>
            </div>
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
        {step !== 'confirmed' && (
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
              <span>FREE Pan-India Express Shipping unlocked!</span>
            ) : (
              <span>
                Add ₹
                {(subtotal === 0 ? PEHNAVA_INFO.freeShippingAbove : freeShippingRemaining).toLocaleString('en-IN')}{' '}
                more for FREE Pan-India Shipping
              </span>
            )}
          </div>
        )}

        {/* Body */}
        <div data-lenis-prevent className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5">
          {step === 'confirmed' ? (
            <div
              className="rounded-3xl border p-6 text-center"
              style={{ borderColor: 'var(--ph-border-strong)', backgroundColor: 'var(--ph-surface)' }}
            >
              <div
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: 'rgba(0,123,138,0.12)', color: 'var(--ph-teal)' }}
              >
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-teal)' }}>
                Order #{orderId}
              </p>
              <h3 className="mt-1 text-xl font-extrabold">Your handcrafted pair is booked!</h3>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ph-ink-muted)' }}>
                {customerName.trim() ? `Thank you, ${customerName.trim()}! ` : ''}
                We’ve sent your order receipt &amp; live tracking link via SMS.{' '}
                {deliveryMode === 'pickup'
                  ? 'Ready for pickup at Johari Bazar Shop #168 / Pacific Mall.'
                  : 'Dispatched from Jaipur within 24 hours (3–5 days Pan-India delivery).'}
              </p>

              <div
                className="mt-5 space-y-1.5 rounded-2xl border p-4 text-left text-xs"
                style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-bg)' }}
              >
                <div className="flex justify-between">
                  <span style={{ color: 'var(--ph-ink-muted)' }}>Payment</span>
                  <span className="font-bold">{paymentMode}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--ph-ink-muted)' }}>Delivery</span>
                  <span className="font-bold">
                    {deliveryMode === 'pickup' ? 'Jaipur Store Pickup' : 'Pan-India Express'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep('bag')
                  onClose()
                }}
                className="mt-6 w-full rounded-full py-3 text-xs font-bold"
                style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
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
          ) : step === 'bag' ? (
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

              {/* First-Order Promo Code */}
              <div
                className="flex items-center justify-between gap-3 rounded-2xl border border-dashed p-3.5 text-xs"
                style={{ borderColor: 'var(--ph-pink)', backgroundColor: 'var(--ph-pink-soft)' }}
              >
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                  <div>
                    <p className="font-bold">JAIPUR10 · 10% Off First Order</p>
                    <p className="text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
                      {couponApplied ? `Saved ₹${discount.toLocaleString('en-IN')}!` : 'Tap to apply instant savings'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCouponApplied((v) => !v)}
                  className="shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold"
                  style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
                >
                  {couponApplied ? 'Applied ✓' : 'Apply'}
                </button>
              </div>
            </>
          ) : (
            <form id="pehnava-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {/* Delivery Mode */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('shipping')}
                  className="rounded-xl border px-3 py-2.5 text-xs font-bold"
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
                  className="rounded-xl border px-3 py-2.5 text-xs font-bold"
                  style={{
                    borderColor: deliveryMode === 'pickup' ? 'var(--ph-pink)' : 'var(--ph-border)',
                    backgroundColor: deliveryMode === 'pickup' ? 'var(--ph-pink-soft)' : 'var(--ph-surface)',
                    color: deliveryMode === 'pickup' ? 'var(--ph-pink)' : 'var(--ph-ink)',
                  }}
                >
                  Jaipur Store Pickup
                </button>
              </div>

              <div className="space-y-3">
                <input
                  id="ph-cust-name"
                  name="customerName"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--ph-border-strong)',
                    backgroundColor: 'var(--ph-surface)',
                    color: 'var(--ph-ink)',
                  }}
                />
                <input
                  id="ph-cust-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (for order tracking) *"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    borderColor: 'var(--ph-border-strong)',
                    backgroundColor: 'var(--ph-surface)',
                    color: 'var(--ph-ink)',
                  }}
                />
                {deliveryMode === 'shipping' && (
                  <>
                    <input
                      id="ph-cust-address"
                      name="address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street / Locality, City *"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        borderColor: 'var(--ph-border-strong)',
                        backgroundColor: 'var(--ph-surface)',
                        color: 'var(--ph-ink)',
                      }}
                    />
                    <input
                      id="ph-cust-pin"
                      name="pincode"
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Pin Code (e.g. 302003) *"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                      style={{
                        borderColor: 'var(--ph-border-strong)',
                        backgroundColor: 'var(--ph-surface)',
                        color: 'var(--ph-ink)',
                      }}
                    />
                  </>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ph-ink-muted)' }}>
                  <CreditCard className="h-3.5 w-3.5" style={{ color: 'var(--ph-teal)' }} />
                  Payment Method
                </p>
                <div className="space-y-2">
                  {(['UPI / Card (Razorpay)', 'Cash on Delivery'] as const).map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPaymentMode(pm)}
                      className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold"
                      style={{
                        borderColor: paymentMode === pm ? 'var(--ph-teal)' : 'var(--ph-border)',
                        backgroundColor: paymentMode === pm ? 'rgba(0,123,138,0.1)' : 'var(--ph-surface)',
                        color: paymentMode === pm ? 'var(--ph-teal)' : 'var(--ph-ink)',
                      }}
                    >
                      <span>{pm}</span>
                      {pm.includes('UPI') && (
                        <span className="rounded-full bg-[#007B8A]/15 px-2 py-0.5 text-[10px]">
                          Instant Dispatch
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {step !== 'confirmed' && items.length > 0 && (
          <div
            className="shrink-0 border-t p-5"
            style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-surface)' }}
          >
            <div className="mb-4 space-y-1.5 text-xs">
              <div className="flex justify-between" style={{ color: 'var(--ph-ink-muted)' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-semibold" style={{ color: 'var(--ph-teal)' }}>
                  <span>Promo (JAIPUR10)</span>
                  <span>−₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between" style={{ color: 'var(--ph-ink-muted)' }}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
              </div>
              <div
                className="flex justify-between border-t pt-2 text-sm font-extrabold"
                style={{ borderColor: 'var(--ph-border)' }}
              >
                <span>Total</span>
                <span style={{ color: 'var(--ph-pink)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-opacity hover:opacity-95"
                style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="pehnava-checkout-form"
                className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-opacity hover:opacity-95"
                style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>
                  {paymentMode === 'Cash on Delivery'
                    ? `Place COD Order · ₹${grandTotal.toLocaleString('en-IN')}`
                    : `Pay ₹${grandTotal.toLocaleString('en-IN')} Securely`}
                </span>
              </button>
            )}

            <p
              className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px]"
              style={{ color: 'var(--ph-ink-muted)' }}
            >
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--ph-teal)' }} />
              100% Secure Online Checkout · Easy 7-Day Size Exchange
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
