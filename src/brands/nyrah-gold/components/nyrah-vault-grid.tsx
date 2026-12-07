'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Sparkles, MessageCircle, ArrowUpRight } from 'lucide-react'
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

function TiltJewelleryCard({
  item,
  qs,
  onAdd,
}: {
  item: CatalogItem
  qs: string
  onAdd: () => void
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 8, ry: px * 8 })
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 160ms ease-out',
        borderColor: 'var(--border)',
        backgroundColor: 'var(--surface)',
      }}
      className="group flex flex-col border hover:border-[#C8A45D] hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F2EFE9]">
        <Link href={`/product/${item.slug}${qs}`} className="block h-full w-full">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
          {item.karat && (
            <span className="bg-[#0D5C63] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
              {item.karat} {item.weightGrams ? `· ${item.weightGrams}` : ''}
            </span>
          )}
          {item.badge && (
            <span className="bg-[#FAF9F6]/95 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A6925]">
              {item.badge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>
          {item.category}
        </p>
        <Link
          href={`/product/${item.slug}${qs}`}
          className="font-heading mt-1 text-base sm:text-lg leading-snug hover:underline"
        >
          {item.name}
        </Link>

        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-base font-extrabold">{formatPrice(item.price, 'AED')}</span>
          <span className="text-[10px] font-semibold" style={{ color: 'var(--badge-ink)' }}>
            4 × {formatTabbyInstallment(item.price)}
          </span>
        </div>

        <div className="mt-auto pt-4 flex gap-2">
          <button
            type="button"
            onClick={onAdd}
            className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Bag
          </button>
          <Link
            href={`/product/${item.slug}${qs}`}
            aria-label={`View ${item.name}`}
            className="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[#C8A45D]"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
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
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Header + Fluid layoutId Tabs */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8A6925]">
            SHOP BY BUDGET &amp; KARAT
          </p>
          <h2 className="font-heading mt-2 text-3xl sm:text-5xl tracking-[0.02em]">
            The Nyrah Vault
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-1.5 border p-1.5"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                style={{ color: active ? '#FAF9F6' : 'var(--ink)' }}
              >
                {active && (
                  <motion.span
                    layoutId="nyrah-vault-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#0D5C63]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Vault Grid with Mejuri-inspired Peacock Teal Editorial Interruption Card */}
      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, idx) => (
            <React.Fragment key={item.id}>
              {idx === 3 && (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col justify-between border border-[#C8A45D]/70 p-6 text-[#FAF9F6]"
                  style={{ backgroundColor: '#0D5C63' }}
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E6C98B]">
                      <Sparkles className="h-3.5 w-3.5" />
                      NYRAH SHOWROOM PROMISE
                    </p>
                    <h3 className="font-heading mt-4 text-2xl leading-snug tracking-wide">
                      0% Making Charges &amp; Complimentary NYRAH Perfume
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-white/80">
                      Every purchase comes with transparent gram weight verification, Tabby
                      4-payment flexibility, and our signature NYRAH 25ml Eau de Parfum or branded
                      keepsake gift.
                    </p>
                  </div>

                  <a
                    href={conciergeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 bg-[#C8A45D] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A0F10] transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Ask Al Karama Specialist
                  </a>
                </motion.div>
              )}

              <TiltJewelleryCard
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
