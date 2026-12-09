'use client'

import React, { useEffect, useState } from 'react'
import { Instagram, MapPin, Phone } from 'lucide-react'
import { PehnavaThemeProvider } from './components/pehnava-theme-context'
import { PehnavaHeader } from './components/pehnava-header'
import { PehnavaHero } from './components/pehnava-hero'
import { PehnavaCatalog } from './components/pehnava-catalog'
import { PehnavaCraftStory } from './components/pehnava-craft-story'
import { PehnavaReels } from './components/pehnava-reels'
import { PehnavaHeritageStores } from './components/pehnava-heritage-stores'
import { PehnavaBagDrawer, type PehnavaBagItem } from './components/pehnava-bag-drawer'
import { PEHNAVA_INFO, type PehnavaProduct } from './pehnava-data'

interface PehnavaHomeViewProps {
  brandQuery?: string | null
}

function PehnavaHomeInner({ brandQuery }: PehnavaHomeViewProps) {
  const [bag, setBag] = useState<PehnavaBagItem[]>([])
  const [bagOpen, setBagOpen] = useState(false)

  useEffect(() => {
    document.title = 'पहनावा | PEHNAVA Pure Ethnicity — Handcrafted Jaipur Juttis & Jewellery'
  }, [])

  const addToBag = (product: PehnavaProduct, size: string) => {
    const key = `${product.id}__${size}`
    setBag((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { key, product, size, qty: 1 }]
    })
  }

  const quickShopFromReel = (product: PehnavaProduct) => {
    addToBag(product, product.sizes[1] ?? product.sizes[0])
    setBagOpen(true)
  }

  const updateQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    )
  }

  const bagCount = bag.reduce((sum, i) => sum + i.qty, 0)

  return (
    <>
      <PehnavaHeader brandQuery={brandQuery} bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <PehnavaHero onOpenBag={() => setBagOpen(true)} />

        {/* Royal Heritage Ticker */}
        <div
          className="overflow-hidden border-y py-3.5 text-[11px] font-bold uppercase tracking-[0.24em]"
          style={{
            borderColor: 'var(--ph-border)',
            backgroundColor: 'var(--ph-surface)',
            color: 'var(--ph-pink)',
          }}
        >
          <div className="animate-marquee gap-10 px-6" style={{ animationDuration: '28s' }}>
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-10">
                <span>पहनावा · PURE ETHNICITY · JAIPUR</span>
                <span className="opacity-35">✦</span>
                <span>4 STORES: JOHARI BAZAR · TRIPOLIYA · PACIFIC MALL · CITY BAZAR</span>
                <span className="opacity-35">✦</span>
                <span>FREE PAN-INDIA SHIPPING ABOVE ₹1,499</span>
                <span className="opacity-35">✦</span>
                <span>TRANSPARENT FIXED ONLINE PRICING</span>
                <span className="opacity-35">✦</span>
              </div>
            ))}
          </div>
        </div>

        <PehnavaCatalog onAddToBag={addToBag} />

        <PehnavaCraftStory onAddToBag={addToBag} />

        <PehnavaReels onQuickShop={quickShopFromReel} />

        <PehnavaHeritageStores />
      </main>

      {/* Footer */}
      <footer
        className="border-t pb-24 pt-14 md:pb-14"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: 'var(--ph-bg)',
          color: 'var(--ph-ink-muted)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/pehnava/logo.jpg"
                  alt="Pehnava Pure Ethnicity"
                  className="h-11 w-11 rounded-full border border-black/10 bg-white object-cover"
                />
                <div>
                  <span className="block text-lg font-extrabold" style={{ color: 'var(--ph-pink)' }}>
                    {PEHNAVA_INFO.hindiName}
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em]">
                    PURE ETHNICITY · JAIPUR
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed">
                {PEHNAVA_INFO.tagline} Handcrafted footwear for women, men &amp; kids + everyday and
                festive jewellery across 4 boutiques in Jaipur.
              </p>
            </div>

            <div className="space-y-2 text-xs md:col-span-4">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-pink)' }}>
                Flagship &amp; Online Orders
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                <span>{PEHNAVA_INFO.flagshipAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                <a href={`tel:${PEHNAVA_INFO.phoneRaw}`} className="hover:underline" style={{ color: 'var(--ph-ink)' }}>
                  {PEHNAVA_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ph-pink)' }} />
                <a
                  href={PEHNAVA_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: 'var(--ph-ink)' }}
                >
                  {PEHNAVA_INFO.instagramHandle}
                </a>
              </p>
            </div>

            <div className="space-y-2 text-xs md:col-span-3">
              <p className="font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ph-pink)' }}>
                Store Timings
              </p>
              <p className="font-bold" style={{ color: 'var(--ph-ink)' }}>
                {PEHNAVA_INFO.hours}
              </p>
              <p>Monday – Sunday</p>
              <p className="pt-2 text-[11px]">Pan-India Shipping · Store Pickup</p>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px]"
            style={{ borderColor: 'var(--ph-border)' }}
          >
            <p>© {new Date().getFullYear()} पहनावा · Pehnava Pure Ethnicity, Jaipur.</p>
            <a
              href="https://www.jainovatechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border px-3.5 py-1.5 font-semibold transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--ph-border-strong)', color: 'var(--ph-pink)' }}
            >
              Digital Flagship Concept by Jainova Technologies
            </a>
          </div>
        </div>
      </footer>

      <PehnavaBagDrawer
        open={bagOpen}
        items={bag}
        onUpdateQty={updateQty}
        onClearBag={() => setBag([])}
        onClose={() => setBagOpen(false)}
      />
    </>
  )
}

export function PehnavaHomeView({ brandQuery }: PehnavaHomeViewProps) {
  return (
    <PehnavaThemeProvider>
      <PehnavaHomeInner brandQuery={brandQuery} />
    </PehnavaThemeProvider>
  )
}
