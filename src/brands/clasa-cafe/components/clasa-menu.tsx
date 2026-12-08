'use client'

import React, { useState } from 'react'
import { ArrowUpRight, Minus, Plus, UtensilsCrossed } from 'lucide-react'
import { CLASA_MENU_CATEGORIES, CLASA_MENU_ITEMS, type ClasaMenuItem } from '../clasa-data'

interface ClasaMenuProps {
  cart: Record<string, number>
  onAdd: (id: string) => void
  onRemove: (id: string) => void
  onOpenOrder: () => void
}

export function ClasaMenu({ cart, onAdd, onRemove, onOpenOrder }: ClasaMenuProps) {
  const [activeCat, setActiveCat] = useState<(typeof CLASA_MENU_CATEGORIES)[number]['id']>('signatures')

  const catObj = CLASA_MENU_CATEGORIES.find((c) => c.id === activeCat) ?? CLASA_MENU_CATEGORIES[0]
  const items: ClasaMenuItem[] = CLASA_MENU_ITEMS.filter((i) => i.category === activeCat)

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)
  const totalAmount = CLASA_MENU_ITEMS.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.price, 0)

  return (
    <section
      id="menu"
      className="border-y py-20 sm:py-28"
      style={{
        borderColor: 'var(--cc-border)',
        backgroundColor: 'var(--cc-surface-alt)',
        color: 'var(--cc-ink)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: 'var(--cc-gold)' }}
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Printed House Menu · 100% Veg
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Signatures, brews &amp;
              <br />
              <span style={{ color: 'var(--cc-gold)' }}>courtyard favourites.</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--cc-ink-muted)' }}>
            Tap <strong>+ Add</strong> on any dish to pre-order for your table or takeaway directly on
            WhatsApp — fresh from our kitchen, zero delivery-app markup.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CLASA_MENU_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCat
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className="rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:py-2.5"
                style={{
                  borderColor: isSelected ? 'var(--cc-cta-bg)' : 'var(--cc-border-strong)',
                  backgroundColor: isSelected ? 'var(--cc-cta-bg)' : 'var(--cc-surface)',
                  color: isSelected ? 'var(--cc-cta-fg)' : 'var(--cc-ink)',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Editorial Split: Sticky Visual LEFT, Printed Specialty Menu Board RIGHT */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div
              className="overflow-hidden rounded-[2rem] border shadow-sm"
              style={{
                borderColor: 'var(--cc-border)',
                backgroundColor: 'var(--cc-surface)',
              }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141311]">
                <img
                  key={catObj.image}
                  src={catObj.image}
                  alt={catObj.label}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0F0E0D]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E8C68E]">
                  {catObj.label}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm font-bold">{catObj.caption}</p>
                <p className="mt-1.5 text-xs" style={{ color: 'var(--cc-ink-muted)' }}>
                  Freshly prepared at Plot 742, Ajmer Rd, Nirman Nagar · Avg. ₹400 for two
                </p>
              </div>
            </div>

            {totalItems > 0 && (
              <div
                className="mt-4 flex items-center justify-between gap-4 rounded-2xl border p-4 shadow-sm"
                style={{
                  borderColor: 'var(--cc-gold)',
                  backgroundColor: 'var(--cc-surface)',
                }}
              >
                <div>
                  <p className="text-xs font-bold" style={{ color: 'var(--cc-gold)' }}>
                    {totalItems} item{totalItems > 1 ? 's' : ''} ready · ₹{totalAmount.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
                    Direct WhatsApp table / takeaway order
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--cc-cta-bg)',
                    color: 'var(--cc-cta-fg)',
                  }}
                >
                  Review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Printed Menu Sheet */}
          <div
            className="divide-y rounded-[2rem] border px-5 py-2 sm:px-8 lg:col-span-7"
            style={{
              borderColor: 'var(--cc-border)',
              backgroundColor: 'var(--cc-surface)',
            }}
          >
            {items.map((item) => {
              const qty = cart[item.id] ?? 0
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 py-5"
                  style={{ borderColor: 'var(--cc-border)' }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border border-[#1E6B45]"
                        aria-label="Vegetarian"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1E6B45]" />
                      </span>
                      <h3 className="text-sm font-bold sm:text-base">{item.name}</h3>
                      {item.tag && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: 'var(--cc-gold-soft)',
                            color: 'var(--cc-gold)',
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--cc-ink-muted)' }}>
                      {item.description}
                    </p>
                    <p className="mt-2 text-sm font-extrabold">₹{item.price}</p>
                  </div>

                  <div className="shrink-0 pt-1">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item.id)}
                        className="inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors"
                        style={{
                          borderColor: 'var(--cc-border-strong)',
                          backgroundColor: 'var(--cc-bg)',
                          color: 'var(--cc-ink)',
                        }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    ) : (
                      <div
                        className="inline-flex items-center gap-2 rounded-full px-2.5 py-1.5 text-xs font-bold"
                        style={{
                          backgroundColor: 'var(--cc-cta-bg)',
                          color: 'var(--cc-cta-fg)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-0.5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[16px] text-center">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onAdd(item.id)}
                          aria-label={`Add another ${item.name}`}
                          className="p-0.5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
