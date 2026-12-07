'use client'

import React, { useState } from 'react'
import { MessageCircle, Sparkles, ShieldCheck, Calculator } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { buildWhatsAppUrl, formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface NyrahGoldCalculatorProps {
  brand: BrandConfig
}

const KARAT_RATES: Record<'18K' | '21K' | '22K' | '24K', { rate: number; label: string }> = {
  '18K': { rate: 250.75, label: '18K Saudi / Everyday Fine Gold' },
  '21K': { rate: 292.75, label: '21K Classic Arabian Gold' },
  '22K': { rate: 302.25, label: '22K (916) Bridal & Heritage Gold' },
  '24K': { rate: 326.5, label: '24K (999.9) Investment Coins & Bars' },
}

const WEIGHT_PRESETS = [
  { label: '0.5g Ring', grams: 0.5 },
  { label: '1.8g Pendant', grams: 1.8 },
  { label: '4.8g Bangle', grams: 4.8 },
  { label: '10g Bridal', grams: 10 },
  { label: '25g Set', grams: 25 },
]

export function NyrahGoldCalculator({ brand }: NyrahGoldCalculatorProps) {
  const [karat, setKarat] = useState<'18K' | '21K' | '22K' | '24K'>('18K')
  const [grams, setGrams] = useState<number>(2.5)

  const unitRate = KARAT_RATES[karat].rate
  const baseGoldValue = Math.round(unitRate * grams)
  const typicalMakingSavings = Math.round(baseGoldValue * 0.12)
  const tabbyPart = formatTabbyInstallment(baseGoldValue)

  const lockRateUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋\nI used your Live Dubai Gold Estimator and would like to lock today's rate:\n\n• Purity: ${karat} (${unitRate.toFixed(2)} AED/g)\n• Estimated Weight: ${grams.toFixed(1)}g\n• Indicative Value (0% Making Charge): ${formatPrice(baseGoldValue, 'AED')}\n• Tabby Split: 4 × ${tabbyPart}\n\nPlease share available designs in this weight range!`
  )

  return (
    <section
      id="calculator"
      className="border-y py-16 sm:py-24"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: '#0D5C63',
        color: '#FAF9F6',
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Context */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#E6C98B]">
            <Calculator className="h-3.5 w-3.5" />
            INTERACTIVE DUBAI GOLD UTILITY
          </p>
          <h2 className="font-heading mt-3 text-3xl sm:text-5xl leading-[1.1] tracking-[0.02em]">
            Live Dubai Gold &amp; Tabby Estimator
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Select your purity and slide gram weight to calculate today&apos;s indicative Dubai gold
            value, see how much you save with <strong>0% Making Charges</strong> on selected
            collections, and preview your <strong>Tabby 4 interest-free payments</strong>.
          </p>

          <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-white/85">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#E6C98B]" />
              100% Transparent Dubai Gold &amp; Jewellery Group Indicative Rates
            </p>
            <p className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#E6C98B]" />
              Have old gold? Bring it to Shop No. 62, Al Attar Mall for instant exchange credit
            </p>
          </div>
        </div>

        {/* Right Interactive Calculator Card */}
        <div className="lg:col-span-7">
          <div className="border border-[#C8A45D]/50 bg-[#FAF9F6] p-6 sm:p-8 text-[#111315] shadow-2xl">
            {/* Step 1: Karat Picker */}
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555A5E]">
              1. Select Gold Purity
            </p>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {(['18K', '21K', '22K', '24K'] as const).map((k) => {
                const active = karat === k
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKarat(k)}
                    className="border py-3 text-center transition-all"
                    style={{
                      borderColor: active ? '#0D5C63' : '#D9D2C5',
                      backgroundColor: active ? '#0D5C63' : '#FFFFFF',
                      color: active ? '#FAF9F6' : '#111315',
                    }}
                  >
                    <span className="block font-heading text-base font-bold">{k}</span>
                    <span className="mt-0.5 block text-[10px] opacity-80">
                      {KARAT_RATES[k].rate}/g
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Step 2: Gram Weight Slider */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#555A5E]">
                  2. Adjust Net Weight (Grams)
                </p>
                <span className="font-heading text-2xl font-bold text-[#0D5C63]">
                  {grams.toFixed(1)} g
                </span>
              </div>

              <input
                type="range"
                min={0.4}
                max={50}
                step={0.1}
                value={grams}
                onChange={(e) => setGrams(parseFloat(e.target.value))}
                aria-label="Gold weight in grams"
                className="mt-3 h-2 w-full cursor-pointer accent-[#0D5C63]"
              />

              <div className="mt-3 flex flex-wrap gap-1.5">
                {WEIGHT_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setGrams(p.grams)}
                    className="border border-[#D9D2C5] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111315] hover:border-[#0D5C63]"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Output Readout */}
            <div className="mt-7 grid gap-3 border-y border-[#E7E1D6] py-5 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#555A5E]">
                  Indicative Gold Value
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-[#111315]">
                  {formatPrice(baseGoldValue, 'AED')}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0D5C63]">
                  0% Making Savings
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-[#0D5C63]">
                  ~{formatPrice(typicalMakingSavings, 'AED')}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A6925]">
                  Tabby Pay-in-4
                </p>
                <p className="font-heading mt-1 text-2xl font-bold text-[#8A6925]">
                  {tabbyPart}
                </p>
                <p className="text-[10px] text-[#555A5E]">× 4 interest-free</p>
              </div>
            </div>

            {/* Lock Rate CTA */}
            <a
              href={lockRateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#0D5C63] py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4 text-[#E6C98B]" />
              Lock Today&apos;s Rate on WhatsApp ({brand.brand.whatsappDisplay})
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
