'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Banknote,
  Copy,
  Check,
  MessageCircle,
  Truck,
  ShoppingBag,
  Building2,
} from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { StoreFrame } from './store-frame'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface CheckoutViewProps {
  brand: BrandConfig
  brandQuery?: string | null
}

function CheckoutInner({ brand, brandQuery }: CheckoutViewProps) {
  const { lines, subtotal, totalCount } = useCart()
  const isUAE = Boolean(brand.brand.uaeEmirates && brand.brand.uaeEmirates.length > 0)
  const currency = brand.brand.currency ?? 'INR'
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod' | 'tabby' | 'bank'>(
    isUAE ? 'tabby' : 'upi'
  )
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState(brand.brand.uaeEmirates?.[0] ?? '')
  const [pincode, setPincode] = useState('')
  const [copiedUpi, setCopiedUpi] = useState(false)

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''
  const threshold = brand.brand.freeShippingThreshold ?? 2999
  const shippingFee = subtotal >= threshold || subtotal === 0 ? 0 : isUAE ? 25 : 199
  const grandTotal = subtotal + shippingFee

  const orderItemsSummary = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.item.name} (${l.size}${l.item.weightGrams ? ` · ${l.item.weightGrams}` : ''}) x${l.quantity} — ${formatPrice(
          l.item.price * l.quantity,
          currency
        )}`
    )
    .join('\n')

  const paymentLabel =
    paymentMethod === 'tabby'
      ? `Tabby Pay-in-4 (4 × ${formatTabbyInstallment(grandTotal)} interest-free)`
      : paymentMethod === 'bank'
        ? 'UAE Bank Transfer'
        : paymentMethod === 'upi'
          ? 'Prepaid UPI (GPay / PhonePe / Paytm)'
          : paymentMethod === 'card'
            ? 'Credit / Debit Card Link'
            : 'Cash on Delivery (Confirmed via WhatsApp)'

  const whatsappMessage = [
    `Hello ${brand.brand.name} 👋`,
    `NEW ${paymentMethod === 'cod' ? 'COD (WHATSAPP VERIFIED)' : 'ORDER'} CONFIRMATION`,
    `────────────────────`,
    orderItemsSummary,
    `────────────────────`,
    `Subtotal: ${formatPrice(subtotal, currency)}`,
    `Insured Delivery: ${shippingFee === 0 ? 'FREE' : formatPrice(shippingFee, currency)}`,
    `Total Payable: ${formatPrice(grandTotal, currency)}`,
    `Payment Mode: ${paymentLabel}`,
    '',
    `Delivery Details:`,
    `Name: ${fullName.trim() || 'Not provided'}`,
    `Phone: ${phone.trim() || 'Not provided'}`,
    `Address: ${address.trim() || 'Not provided'}`,
    `${isUAE ? 'Emirate' : 'City / Pincode'}: ${[city.trim(), pincode.trim()].filter(Boolean).join(' - ') || 'Not provided'}`,
    '',
    `Please confirm availability & share payment / dispatch details.`,
  ].join('\n')

  const whatsappUrl = buildWhatsAppUrl(brand.brand.whatsappDigits, whatsappMessage)

  const handleCopyUpi = () => {
    if (!brand.brand.upiLabel) return
    navigator.clipboard?.writeText(brand.brand.upiLabel)
    setCopiedUpi(true)
    window.setTimeout(() => setCopiedUpi(false), 1800)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href={`/shop${qs}`}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] opacity-70 hover:opacity-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Continue Shopping
      </Link>

      <div className="mt-4 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
          PREPAID EXPRESS CHECKOUT
        </p>
        <h1 className="font-heading mt-1 text-4xl sm:text-5xl">Complete Your Order</h1>
      </div>

      {lines.length === 0 ? (
        <div
          className="mt-10 flex flex-col items-center justify-center border py-20 text-center"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <ShoppingBag className="h-10 w-10 opacity-30" />
          <p className="font-heading mt-4 text-3xl">Your bag is currently empty</p>
          <p className="mt-2 max-w-sm text-xs" style={{ color: 'var(--ink-muted)' }}>
            Add any imported jacket, knit sweater, or overcoat to preview our streamlined prepaid
            checkout experience.
          </p>
          <Link
            href={`/shop${qs}`}
            className="mt-6 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Browse Arrivals
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Shipping Form & Payment Method */}
          <div className="space-y-8 lg:col-span-7">
            {/* Shipping Details */}
            <div
              className="border p-6 sm:p-8"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <h2 className="font-heading text-2xl">
                1. {isUAE ? 'UAE Delivery Details' : 'Delivery Details (Pan-India)'}
              </h2>
              <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                Insured express dispatch within 24 hours from {brand.brand.landmark},{' '}
                {brand.brand.city}.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    WhatsApp / Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    Complete Street Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark"
                    className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    {isUAE ? 'UAE Emirate' : 'City'}
                  </label>
                  {isUAE && brand.brand.uaeEmirates ? (
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    >
                      {brand.brand.uaeEmirates.map((em) => (
                        <option key={em} value={em} style={{ color: '#111' }}>
                          {em}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Jaipur / Delhi / Mumbai"
                      className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    />
                  )}
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    {isUAE ? 'Area / Building' : 'Pincode'}
                  </label>
                  <input
                    type="text"
                    maxLength={isUAE ? 40 : 6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder={isUAE ? 'e.g. Al Karama, Bur Dubai' : '302017'}
                    className="mt-1.5 w-full border px-3.5 py-3 text-xs outline-none"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Prepaid Payment Selection */}
            <div
              className="border p-6 sm:p-8"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <h2 className="font-heading text-2xl">
                2.{' '}
                {isUAE
                  ? 'Payment Method (Tabby BNPL / Card / Bank)'
                  : brand.brand.codEnabled
                    ? 'Payment Method (Prepaid or Verified COD)'
                    : 'Prepaid Payment Method'}
              </h2>
              <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {brand.brand.policyLine}
              </p>

              {isUAE ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('tabby')}
                    className="flex items-center gap-3 border p-4 text-left transition-colors"
                    style={{
                      borderColor: paymentMethod === 'tabby' ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor:
                        paymentMethod === 'tabby' ? 'var(--surface-elevated)' : 'transparent',
                    }}
                  >
                    <Smartphone className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">Tabby Pay-in-4</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        4 × {formatTabbyInstallment(grandTotal)}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className="flex items-center gap-3 border p-4 text-left transition-colors"
                    style={{
                      borderColor: paymentMethod === 'card' ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor:
                        paymentMethod === 'card' ? 'var(--surface-elevated)' : 'transparent',
                    }}
                  >
                    <CreditCard className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">Card / Apple Pay</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        Visa / Mastercard link
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className="flex items-center gap-3 border p-4 text-left transition-colors"
                    style={{
                      borderColor: paymentMethod === 'bank' ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor:
                        paymentMethod === 'bank' ? 'var(--surface-elevated)' : 'transparent',
                    }}
                  >
                    <Building2 className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">Bank Transfer</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        UAE IBAN Instant
                      </p>
                    </div>
                  </button>
                </div>
              ) : (
                <div className={`mt-5 grid gap-3 ${brand.brand.codEnabled ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className="flex items-center gap-3 border p-4 text-left transition-colors"
                    style={{
                      borderColor: paymentMethod === 'upi' ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor:
                        paymentMethod === 'upi' ? 'var(--surface-elevated)' : 'transparent',
                    }}
                  >
                    <Smartphone className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">UPI Instant</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        GPay, PhonePe, Paytm
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className="flex items-center gap-3 border p-4 text-left transition-colors"
                    style={{
                      borderColor: paymentMethod === 'card' ? 'var(--ink)' : 'var(--border-strong)',
                      backgroundColor:
                        paymentMethod === 'card' ? 'var(--surface-elevated)' : 'transparent',
                    }}
                  >
                    <CreditCard className="h-5 w-5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">Card Prepaid</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        Credit / Debit Card link
                      </p>
                    </div>
                  </button>

                  {brand.brand.codEnabled && (
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className="flex items-center gap-3 border p-4 text-left transition-colors"
                      style={{
                        borderColor: paymentMethod === 'cod' ? 'var(--ink)' : 'var(--border-strong)',
                        backgroundColor:
                          paymentMethod === 'cod' ? 'var(--surface-elevated)' : 'transparent',
                      }}
                    >
                      <Banknote className="h-5 w-5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider">COD Verified</p>
                        <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          1-Tap WhatsApp Confirm
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              )}

              {paymentMethod === 'cod' && brand.brand.codEnabled && (
                <div
                  className="mt-4 flex items-start gap-2 border px-4 py-3 text-xs"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--badge-bg)',
                    color: 'var(--badge-ink)',
                  }}
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {brand.brand.codNote ??
                      'Cash on Delivery orders are confirmed instantly via WhatsApp before dispatch — protecting against fake COD orders.'}
                  </span>
                </div>
              )}

              {paymentMethod === 'upi' && brand.brand.upiLabel && (
                <div
                  className="mt-4 flex items-center justify-between border px-4 py-3 text-xs"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)' }}
                >
                  <span style={{ color: 'var(--ink-muted)' }}>
                    Official UPI ID:{' '}
                    <strong style={{ color: 'var(--ink)' }}>{brand.brand.upiLabel}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 text-xs font-bold"
                  >
                    {copiedUpi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedUpi ? 'Copied' : 'Copy UPI'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div
              className="border p-6 sm:p-8 lg:sticky lg:top-28"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
            >
              <h2 className="font-heading text-2xl">Order Summary ({totalCount})</h2>

              <div className="mt-5 space-y-4 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
                {lines.map((line) => (
                  <div key={line.key} className="flex gap-3.5">
                    <img
                      src={line.item.image}
                      alt={line.item.name}
                      className="h-20 w-16 shrink-0 object-cover"
                    />
                    <div className="flex flex-1 flex-col min-w-0">
                      <p className="truncate text-sm font-semibold">{line.item.name}</p>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        Size: {line.size} · Qty: {line.quantity}
                      </p>
                      <p className="mt-auto text-sm font-bold">
                        {formatPrice(line.item.price * line.quantity, currency)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between" style={{ color: 'var(--ink-muted)' }}>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--ink-muted)' }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5" />
                    {isUAE ? 'Next-Day Insured UAE Delivery' : 'Insured Pan-India Express'}
                  </span>
                  <span>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee, currency)}</span>
                </div>
                <div
                  className="flex justify-between border-t pt-3 text-base font-extrabold"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span>Total Payable</span>
                  <span>{formatPrice(grandTotal, currency)}</span>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <MessageCircle className="h-4 w-4" />
                {isUAE
                  ? 'Confirm Order on WhatsApp (+971)'
                  : paymentMethod === 'cod'
                    ? 'Verify & Confirm COD Order on WhatsApp'
                    : 'Confirm Prepaid Order on WhatsApp'}
              </a>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                <ShieldCheck className="h-3.5 w-3.5" />
                Direct to {brand.brand.whatsappDisplay} · {brand.brand.landmark}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function CheckoutView(props: CheckoutViewProps) {
  return (
    <StoreFrame brand={props.brand} brandQuery={props.brandQuery}>
      {() => <CheckoutInner {...props} />}
    </StoreFrame>
  )
}
