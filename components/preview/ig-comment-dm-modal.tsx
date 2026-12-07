'use client'

import React, { useEffect, useState } from 'react'
import {
  X,
  Instagram,
  Send,
  Zap,
  CheckCircle2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import type { BrandConfig } from '@/src/config/types'
import type { ThemePreset } from '@/src/themes/presets'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, cn, formatINR } from '@/lib/utils'

interface IgCommentDmModalProps {
  brand: BrandConfig
  theme: ThemePreset
  isOpen: boolean
  onClose: () => void
}

export function IgCommentDmModal({ brand, theme, isOpen, onClose }: IgCommentDmModalProps) {
  const { addItem } = useCart()
  const config = brand.igCommentDm
  const [step, setStep] = useState<'comment' | 'sending' | 'dm-live'>('comment')
  const [selectedSize, setSelectedSize] = useState('XL')

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  if (!isOpen || !config?.enabled) return null

  const featuredProduct =
    brand.catalog.items.find((i) => i.id === config.featuredProductId) ?? brand.catalog.items[0]

  const triggerAutomation = () => {
    setStep('sending')
    window.setTimeout(() => {
      setStep('dm-live')
    }, 650)
  }

  const instantWhatsappUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hi ${brand.brand.name} 👋 Came via Instagram Auto-DM!\n\nProduct: ${featuredProduct.name}\nSize: ${selectedSize}\nPrice: ${formatINR(featuredProduct.price)} (Prepaid UPI / Card)\n\nPlease share payment link for Pan-India dispatch.`
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={cn(
          'relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border shadow-2xl',
          theme.classes.cardRadius
        )}
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border-strong)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
              <Zap className="h-3.5 w-3.5" />
              Live Conversion Automation Preview
            </div>
            <h2 className="font-heading mt-1 text-2xl sm:text-3xl">
              IG Comment-to-DM &rarr; Instant Prepaid Checkout
            </h2>
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              {config.ownerPitchNote}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Two-Column Interactive Simulation */}
        <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-2">
          {/* Left: Instagram Reel Comment Simulation */}
          <div
            className={cn('flex flex-col border p-5', theme.classes.cardRadius)}
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Instagram className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                {config.handle}
              </span>
              <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {config.reelViews}
              </span>
            </div>

            <div className="mt-3 flex gap-3 border p-2.5" style={{ borderColor: 'var(--border)' }}>
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="h-20 w-16 shrink-0 object-cover"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Instagram Reel
                </p>
                <p className="mt-0.5 text-xs font-semibold leading-snug">{config.reelTitle}</p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  Comment &ldquo;PRICE&rdquo; for instant link &amp; sizes.
                </p>
              </div>
            </div>

            {/* Simulated Unanswered Comment */}
            <div className="mt-4 space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                Incoming Customer Comment
              </p>
              <div
                className="border p-3 text-xs"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)' }}
              >
                <p className="font-bold">@rohan_mehta_delhi</p>
                <p className="mt-1" style={{ color: 'var(--ink)' }}>
                  &ldquo;{config.sampleComment}&rdquo;
                </p>
                <p className="mt-1.5 text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                  Just now · Previously unanswered for 6+ hours
                </p>
              </div>
            </div>

            <div className="mt-auto pt-4">
              {step === 'comment' && (
                <button
                  type="button"
                  onClick={triggerAutomation}
                  className={cn(
                    'flex w-full items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-90',
                    theme.classes.buttonRadius
                  )}
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Simulate Auto-DM Reply (2s)
                </button>
              )}

              {step === 'sending' && (
                <div
                  className="flex w-full items-center justify-center gap-2 border py-3 text-xs font-bold"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Send className="h-3.5 w-3.5 animate-pulse" />
                  Sending Instant Price &amp; Size Card to DM...
                </div>
              )}

              {step === 'dm-live' && (
                <div
                  className="flex w-full items-center justify-between border px-3 py-2.5 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    Auto-DM Delivered in 1.8s
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep('comment')}
                    className="underline text-[11px]"
                  >
                    Replay
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Automated DM + Instant Size & Prepaid Checkout */}
          <div
            className={cn('flex flex-col border p-4', theme.classes.cardRadius)}
            style={{
              borderColor: step === 'dm-live' ? 'var(--accent)' : 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">Customer&apos;s Instagram DM</span>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {step === 'dm-live' ? 'Live Checkout Card' : 'Waiting for trigger'}
              </span>
            </div>

            {step !== 'dm-live' ? (
              <div className="my-auto py-10 text-center">
                <Zap className="mx-auto h-8 w-8 opacity-40" style={{ color: 'var(--accent)' }} />
                <p className="mt-3 text-sm font-semibold">{config.dmHeadline}</p>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {config.dmSubtext}
                </p>
              </div>
            ) : (
              <div className="mt-3 flex flex-1 flex-col">
                <div
                  className="border p-3 text-xs leading-relaxed"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)' }}
                >
                  <p className="font-semibold" style={{ color: 'var(--accent)' }}>
                    {brand.brand.name} Auto-Concierge
                  </p>
                  <p className="mt-1">
                    Hey Rohan! Here&apos;s the <strong>{featuredProduct.name}</strong> —{' '}
                    <strong>{formatINR(featuredProduct.price)}</strong> (Prepaid UPI/Card · Pan-India
                    Delivery to Delhi in 3–4 days). Pick your size below:
                  </p>
                </div>

                {/* Live Size Picker inside DM */}
                <div className="mt-3">
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    Tap Size (M – XXL)
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(featuredProduct.sizes ?? ['M', 'L', 'XL', 'XXL']).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={cn('border py-1.5 text-xs font-bold', theme.classes.buttonRadius)}
                        style={{
                          borderColor:
                            selectedSize === sz ? 'var(--accent)' : 'var(--border-strong)',
                          backgroundColor:
                            selectedSize === sz ? 'var(--accent-soft)' : 'transparent',
                          color: selectedSize === sz ? 'var(--accent)' : 'var(--ink)',
                        }}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-auto space-y-2.5 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      addItem(featuredProduct, selectedSize)
                      onClose()
                    }}
                    className={cn(
                      'flex w-full items-center justify-center gap-2 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em]',
                      theme.classes.buttonRadius
                    )}
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>Open Checkout ({selectedSize})</span>
                  </button>

                  <a
                    href={instantWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex w-full items-center justify-center gap-2 border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em]',
                      theme.classes.buttonRadius
                    )}
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>Chat on WhatsApp ({selectedSize})</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
