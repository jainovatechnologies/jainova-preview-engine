'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Plus, ShieldCheck, Sparkles } from 'lucide-react'
import { PEHNAVA_CATEGORIES, PEHNAVA_PRODUCTS, type PehnavaProduct } from '../pehnava-data'

interface PehnavaCatalogProps {
  onAddToBag: (product: PehnavaProduct, size: string) => void
}

function ProductCard({
  product,
  index,
  onAddToBag,
}: {
  product: PehnavaProduct
  index: number
  onAddToBag: (product: PehnavaProduct, size: string) => void
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0])
  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = () => {
    onAddToBag(product, selectedSize)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1"
      style={{
        borderColor: 'var(--ph-border)',
        backgroundColor: 'var(--ph-surface)',
      }}
    >
      <div className="relative aspect-[4/3.15] w-full overflow-hidden bg-[#1B1618]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#1B1618]/80 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: 'var(--ph-teal)' }}>
          {product.categoryLabel}
        </p>
        <h3 className="mt-1 truncate text-sm font-extrabold tracking-tight" title={product.name}>
          {product.name}
        </h3>

        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-base font-extrabold">₹{product.price.toLocaleString('en-IN')}</span>
          {product.mrp && (
            <span className="text-[11px] line-through opacity-50">₹{product.mrp.toLocaleString('en-IN')}</span>
          )}
          <span className="ml-auto text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--ph-pink)' }}>
            Fixed
          </span>
        </div>

        <div className="mt-2.5 flex min-h-[26px] flex-wrap items-center gap-1">
          {product.sizes.map((sz) => {
            const active = sz === selectedSize
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className="rounded-md border px-2 py-0.5 text-[10px] font-bold transition-colors"
                style={{
                  borderColor: active ? 'var(--ph-pink)' : 'var(--ph-border-strong)',
                  backgroundColor: active ? 'var(--ph-pink-soft)' : 'transparent',
                  color: active ? 'var(--ph-pink)' : 'var(--ph-ink-muted)',
                }}
              >
                {sz}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-bold transition-colors"
          style={{
            backgroundColor: justAdded ? 'var(--ph-teal)' : 'var(--ph-cta-bg)',
            color: justAdded ? '#FFFFFF' : 'var(--ph-cta-fg)',
          }}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added ({selectedSize})
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add to Bag · {selectedSize}
            </>
          )}
        </button>
      </div>
    </motion.article>
  )
}

export function PehnavaCatalog({ onAddToBag }: PehnavaCatalogProps) {
  const [activeCat, setActiveCat] = useState<(typeof PEHNAVA_CATEGORIES)[number]['id']>('all')

  const filtered =
    activeCat === 'all'
      ? PEHNAVA_PRODUCTS
      : PEHNAVA_PRODUCTS.filter((p) => p.category === activeCat)

  return (
    <section
      id="shop"
      className="border-y py-20 sm:py-28"
      style={{
        borderColor: 'var(--ph-border)',
        backgroundColor: 'var(--ph-surface-alt)',
        color: 'var(--ph-ink)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--ph-pink)' }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Online Flagship · Transparent Pricing
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Crafted for weddings,
              <br />
              <span style={{ color: 'var(--ph-pink)' }}>festivals &amp; everyday wear.</span>
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold md:self-auto"
            style={{
              borderColor: 'var(--ph-border-strong)',
              backgroundColor: 'var(--ph-surface)',
            }}
          >
            <ShieldCheck className="h-4 w-4" style={{ color: 'var(--ph-teal)' }} />
            Same fixed price online &amp; in-store · Easy size exchange
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PEHNAVA_CATEGORIES.map((cat) => {
            const active = cat.id === activeCat
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className="rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:py-2.5"
                style={{
                  borderColor: active ? 'var(--ph-cta-bg)' : 'var(--ph-border-strong)',
                  backgroundColor: active ? 'var(--ph-cta-bg)' : 'var(--ph-surface)',
                  color: active ? 'var(--ph-cta-fg)' : 'var(--ph-ink)',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Responsive 4-Column Product Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} onAddToBag={onAddToBag} />
          ))}
        </div>
      </div>
    </section>
  )
}
