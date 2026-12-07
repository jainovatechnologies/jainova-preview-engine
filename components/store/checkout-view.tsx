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
  Truck,
  ShoppingBag,
  Building2,
  Plus,
  Minus,
  Trash2,
  AlertCircle,
  Lock,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import type { BrandConfig } from '@/src/config/types'
import { StoreFrame } from './store-frame'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface CheckoutViewProps {
  brand: BrandConfig
  brandQuery?: string | null
}

function CheckoutInner({ brand, brandQuery }: CheckoutViewProps) {
  const { lines, subtotal, totalCount, updateQty, removeLine, clearCart } = useCart()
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
  const [formError, setFormError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string
    total: number
    itemCount: number
    whatsappUrl: string
  } | null>(null)

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''
  const threshold = brand.brand.freeShippingThreshold ?? 2999
  const shippingFee = subtotal >= threshold || subtotal === 0 ? 0 : isUAE ? 25 : 199
  const grandTotal = subtotal + shippingFee

  const orderItemsSummary = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.item.name} (${l.size}${l.color ? ` · ${l.color}` : ''}${
          l.item.weightGrams ? ` · ${l.item.weightGrams}` : ''
        }) x${l.quantity} — ${formatPrice(l.item.price * l.quantity, currency)}`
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
    `Name: ${fullName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Address: ${address.trim()}`,
    `${isUAE ? 'Emirate' : 'City / Pincode'}: ${[city.trim(), pincode.trim()].filter(Boolean).join(' - ')}`,
    '',
    `Please confirm availability & share payment / dispatch details.`,
  ].join('\n')

  const whatsappUrl = buildWhatsAppUrl(brand.brand.whatsappDigits, whatsappMessage)

  const handleConfirmOrder = () => {
    const cleanPhone = phone.replace(/\D/g, '')
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name before placing your order.')
      return
    }
    if (cleanPhone.length < 9) {
      setFormError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (address.trim().length < 5) {
      setFormError('Please enter your complete street address.')
      return
    }
    if (city.trim().length < 2) {
      setFormError(isUAE ? 'Please select your Emirate.' : 'Please enter your delivery city.')
      return
    }
    setFormError(null)
    setIsProcessing(true)

    const orderId = `${brand.brand.monogram}-${Math.floor(100000 + Math.random() * 900000)}`
    const snapshotTotal = grandTotal
    const snapshotCount = totalCount
    const snapshotWaUrl = whatsappUrl

    window.setTimeout(() => {
      setIsProcessing(false)
      setConfirmedOrder({
        orderId,
        total: snapshotTotal,
        itemCount: snapshotCount,
        whatsappUrl: snapshotWaUrl,
      })
      clearCart()
    }, 1050)
  }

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

      {confirmedOrder ? (
        <div
          className="mx-auto mt-10 max-w-xl border p-8 sm:p-10 text-center"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--badge-ink)' }}>
            ORDER CONFIRMED · #{confirmedOrder.orderId}
          </p>
          <h2 className="font-heading mt-2 text-3xl sm:text-4xl font-bold">
            Thank you, {fullName.trim()}!
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            Your {paymentMethod === 'cod' ? 'COD' : 'Prepaid'} order ({confirmedOrder.itemCount}{' '}
            {confirmedOrder.itemCount === 1 ? 'item' : 'items'} ·{' '}
            <strong style={{ color: 'var(--ink)' }}>
              {formatPrice(confirmedOrder.total, currency)}
            </strong>
            ) has been placed with <strong>{brand.brand.name}</strong>. Insured express dispatch
            tracking will be sent to <strong>{phone}</strong> within 24 hours.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/shop${qs}`}
              className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              Continue Shopping
            </Link>
            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Get Updates on WhatsApp
            </a>
          </div>
        </div>
      ) : lines.length === 0 ? (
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
                    UPI Handle (Verified on WhatsApp):{' '}
                    <strong style={{ color: 'var(--ink)' }}>{brand.brand.upiLabel}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 text-xs font-bold"
                  >
                    {copiedUpi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedUpi ? 'Copied' : 'Copy'}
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
                      className="h-20 w-16 shrink-0 object-cover object-top"
                    />
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-sm font-semibold">{line.item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label="Remove item"
                          className="opacity-45 hover:opacity-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        Size: {line.size}
                        {line.color ? ` · ${line.color}` : ''}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <p className="text-sm font-bold">
                          {formatPrice(line.item.price * line.quantity, currency)}
                        </p>
                        <div
                          className="inline-flex items-center border"
                          style={{ borderColor: 'var(--border-strong)' }}
                        >
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, -1)}
                            className="px-2 py-0.5 hover:opacity-70"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-bold">{line.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, 1)}
                            className="px-2 py-0.5 hover:opacity-70"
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

              {formError && (
                <div className="mt-5 flex items-start gap-2 border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:text-red-400">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleConfirmOrder}
                className="mt-6 flex w-full items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing Secure Order...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    {paymentMethod === 'cod'
                      ? `Place COD Order · ${formatPrice(grandTotal, currency)}`
                      : `Pay ${formatPrice(grandTotal, currency)} Securely`}
                  </>
                )}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                <ShieldCheck className="h-3.5 w-3.5" />
                256-Bit Encrypted Checkout · {brand.brand.landmark}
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
