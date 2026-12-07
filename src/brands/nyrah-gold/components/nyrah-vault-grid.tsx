'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Sparkles, MessageCircle } from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface NyrahVaultGridProps {
  brand: BrandConfig
  brandQuery?: string | null
}

type VaultTab = 'all' | 'under-500' | 'under-1000' | '18k' | '22k'

const TABS: { id: VaultTab; label: string }[] = [
  { id: 'all', label: 'All Vault' },
  { id: 'under-500', label: 'Under AED 500' },
  { id: 'under-1000', label: 'Under AED 1,000' },
  { id: '18k', label: '18K Lightweight' },
  { id: '22k', label: '22K Bridal' },
]

function PlinthCard({
  item,
  qs,
  onAdd,
}: {
  item: CatalogItem
  qs: string
  onAdd: () => void
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col"
    >
      {/* Pure Macro Plinth — Zero Stickers Over Photo */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE5]">
        <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
          />
        </Link>

        <button
          type="button"
          onClick={onAdd}
          className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 bg-[#0D5C63]/95 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#E6C98B]" />
          Add to Bag
        </button>
      </div>

      {/* Minimal Luxury Metadata */}
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--badge-ink)' }}>
          {item.karat ?? '18K Saudi'}{item.weightGrams ? ` · ${item.weightGrams}` : ''}
        </p>
        <Link
          href={`/product/${item.slug}${qs}`}
          className="font-heading mt-1 text-base leading-snug tracking-[0.02em] hover:underline"
        >
          {item.name}
        </Link>

        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-sm font-bold">{formatPrice(item.price, 'AED')}</span>
          <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            4 × {formatTabbyInstallment(item.price)}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export function NyrahVaultGrid({ brand, brandQuery }: NyrahVaultGridProps) {
  const [activeTab, setActiveTab] = useState<VaultTab>('all')
  const { addItem } = useCart()
  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''

  const filtered = useMemo(() => {
    const items = brand.catalog.items
    if (activeTab === 'under-500') return items.filter((i) => i.price <= 500)
    if (activeTab === 'under-1000') return items.filter((i) => i.price <= 1000)
    if (activeTab === '18k') return items.filter((i) => (i.karat ?? '').includes('18K'))
    if (activeTab === '22k') return items.filter((i) => (i.karat ?? '').includes('22K'))
    return items
  }, [brand.catalog.items, activeTab])

  const conciergeUrl = buildWhatsAppUrl(
    brand.brand.whatsappDigits,
    `Hello Nyrah Gold & Diamonds 👋 I'd like personal assistance selecting a piece under my budget and claiming the complimentary NYRAH 25ml perfume gift.`
  )

  return (
    <section
      id="vault"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Header + Minimal Hairline Underline Tabs */}
      <div className="flex flex-col gap-6 border-b pb-8 lg:flex-row lg:items-end lg:justify-between" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6925]">
            SHOP BY BUDGET &amp; KARAT
          </p>
          <h2 className="font-heading mt-2.5 text-3xl sm:text-5xl font-medium tracking-[0.04em]">
            The Nyrah Vault
          </h2>
        </div>

        <div className="flex flex-wrap gap-6">
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="relative pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-75"
                style={{ color: active ? 'var(--ink)' : 'var(--ink-muted)' }}
              >
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId="nyrah-vault-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C8A45D]"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Clean 4-Column Plinth Grid + Deep Emerald Editorial Manifesto Tile */}
      <motion.div layout className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <React.Fragment key={item.id}>
              {idx === 3 && (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col justify-between p-8 text-[#FAF9F6]"
                  style={{ backgroundColor: '#0A3B3F' }}
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6C98B]">
                      <Sparkles className="h-3.5 w-3.5" />
                      THE MAISON PROMISE
                    </p>
                    <h3 className="font-heading mt-5 text-2xl font-medium leading-snug tracking-[0.03em]">
                      0% Making Charges &amp; Complimentary NYRAH Perfume
                    </h3>
                    <p className="mt-4 text-xs leading-relaxed text-white/75">
                      Transparent gram weights, Tabby 4 interest-free payments, and our signature
                      NYRAH 25ml Eau de Parfum on showroom &amp; WhatsApp purchases.
                    </p>
                  </div>

                  <a
                    href={conciergeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-center gap-2 border border-[#C8A45D] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C98B] transition-colors hover:bg-[#C8A45D] hover:text-[#061F22]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Private Concierge
                  </a>
                </motion.div>
              )}

              <PlinthCard
                item={item}
                qs={qs}
                onAdd={() => addItem(item, item.sizes?.[0] ?? 'Standard', true)}
              />
            </React.Fragment>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
