'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Plus, Sparkles } from 'lucide-react'
import { PEHNAVA_PRODUCTS, type PehnavaProduct } from '../pehnava-data'

interface PehnavaCraftStoryProps {
  onAddToBag: (product: PehnavaProduct, size: string) => void
}

const OCCASIONS = [
  {
    id: 'wedding',
    label: 'Wedding & Sangeet',
    mood: 'Royal Dabka, Pearl & Zari',
    note: 'Built with double-cushioned footbeds so you dance all night with zero shoe bite.',
    footwearId: 'ivory-pearl-mules',
    jewelleryId: 'jaipur-kundan-earrings',
  },
  {
    id: 'mehendi',
    label: 'Haldi & Mehendi',
    mood: 'Jewel Velvet & Lac Stacks',
    note: 'Vibrant Jaipur rani pink, mustard & emerald tones paired with clinking lac bangles.',
    footwearId: 'rani-dabka-jutti',
    jewelleryId: 'royal-stack-bangles',
  },
  {
    id: 'everyday',
    label: 'Everyday & Office',
    mood: 'Featherlight Pastel Resham',
    note: 'Breathable soft linings and antique everyday earrings that elevate any kurta or denim.',
    footwearId: 'resham-everyday-jutti',
    jewelleryId: 'royal-stack-bangles',
  },
  {
    id: 'family',
    label: "Groom & Kids'",
    mood: 'Handcrafted Rajwada Mojris',
    note: 'Matching artisanal mojris for men and extra-soft festive juttis for little feet.',
    footwearId: 'rajwada-mens-mojri',
    jewelleryId: 'chota-nawab-kids-jutti',
  },
]

const SILHOUETTES = [
  {
    num: '01',
    name: 'BRIDAL PEARL MULES',
    sub: 'Hand-sewn ivory pearls & mirror work · Cushioned heel',
    count: 'FROM ₹1,549',
    image: '/images/pehnava/pearl-mules.jpg',
    productId: 'ivory-pearl-mules',
  },
  {
    num: '02',
    name: 'VELVET DABKA JUTTIS',
    sub: 'Plush royal velvet with gold zardozi & resham threads',
    count: 'FROM ₹1,199',
    image: '/images/pehnava/bridal-juttis.jpg',
    productId: 'rani-dabka-jutti',
  },
  {
    num: '03',
    name: 'JAIPUR LAC & KADA STACKS',
    sub: 'Curated antique brass kadas & traditional lac sets',
    count: 'FROM ₹899',
    image: '/videos/pehnava/bangle-stacks.jpg',
    productId: 'royal-stack-bangles',
  },
  {
    num: '04',
    name: 'HERITAGE MEN’S MOJRIS',
    sub: 'Classic sherwani & kurta silhouettes · Zero pinch',
    count: 'FROM ₹1,599',
    image: '/images/pehnava/store-bag.jpg',
    productId: 'rajwada-mens-mojri',
  },
  {
    num: '05',
    name: 'STATEMENT JHUMKAS',
    sub: 'Featherlight kundan & oxidised drops for every outfit',
    count: 'FROM ₹799',
    image: '/images/pehnava/earrings-wall.jpg',
    productId: 'jaipur-kundan-earrings',
  },
]

const CRAFT_LAYERS = [
  { num: '01', title: 'Double-Cushioned Footbed', desc: 'Memory-soft insole engineered for 8+ hours of wedding dancing.' },
  { num: '02', title: 'Zero-Bite Heel Collar', desc: 'Hand-rolled soft inner lining that hugs without pinching.' },
  { num: '03', title: 'Artisanal Jaipur Embroidery', desc: 'Real dabka, pearl, mirror & resham stitched by local karigars.' },
]

export function PehnavaCraftStory({ onAddToBag }: PehnavaCraftStoryProps) {
  const [occIdx, setOccIdx] = useState(0)
  const [hoverSil, setHoverSil] = useState(0)

  const activeOcc = OCCASIONS[occIdx]
  const pair1 = PEHNAVA_PRODUCTS.find((p) => p.id === activeOcc.footwearId) ?? PEHNAVA_PRODUCTS[0]
  const pair2 = PEHNAVA_PRODUCTS.find((p) => p.id === activeOcc.jewelleryId) ?? PEHNAVA_PRODUCTS[3]
  const comboTotal = pair1.price + pair2.price

  const addLook = () => {
    onAddToBag(pair1, pair1.sizes[1] ?? pair1.sizes[0])
    onAddToBag(pair2, pair2.sizes[0])
  }

  return (
    <>
      {/* SECTION 1: Scroll-Animated Silhouette Runway List */}
      <section
        className="overflow-hidden border-b py-20 sm:py-28"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: 'var(--ph-bg)',
          color: 'var(--ph-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p
                className="text-xs font-bold uppercase tracking-[0.24em]"
                style={{ color: 'var(--ph-pink)' }}
              >
                Explore By Silhouette
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Five signatures of{' '}
                <span style={{ color: 'var(--ph-pink)' }}>Pink City craft.</span>
              </h2>
            </div>
            <p className="max-w-sm text-xs sm:text-sm" style={{ color: 'var(--ph-ink-muted)' }}>
              Hover or tap any silhouette to preview the craftsmanship up close.
            </p>
          </motion.div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Smooth Animated Preview Frame */}
            <div className="lg:col-span-5">
              <motion.div
                key={SILHOUETTES[hoverSil].image}
                initial={{ opacity: 0.4, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border bg-[#1B1618] shadow-xl"
                style={{ borderColor: 'var(--ph-border-strong)' }}
              >
                <img
                  src={SILHOUETTES[hoverSil].image}
                  alt={SILHOUETTES[hoverSil].name}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(20,14,17,0.88) 100%)',
                  }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F9A8D4]">
                    {SILHOUETTES[hoverSil].count}
                  </p>
                  <p className="mt-1 text-lg font-extrabold">{SILHOUETTES[hoverSil].name}</p>
                </div>
              </motion.div>
            </div>

            {/* Right: Giant Interactive Editorial Rows */}
            <div className="divide-y lg:col-span-7" style={{ borderColor: 'var(--ph-border)' }}>
              {SILHOUETTES.map((sil, idx) => {
                const isSelected = idx === hoverSil
                return (
                  <motion.a
                    key={sil.num}
                    href="#shop"
                    onMouseEnter={() => setHoverSil(idx)}
                    onFocus={() => setHoverSil(idx)}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors sm:py-6"
                    style={{ borderColor: 'var(--ph-border)' }}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="text-xs font-extrabold tracking-widest"
                        style={{ color: isSelected ? 'var(--ph-pink)' : 'var(--ph-ink-muted)' }}
                      >
                        {sil.num}
                      </span>
                      <div>
                        <h3
                          className="text-xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl"
                          style={{ color: isSelected ? 'var(--ph-ink)' : 'var(--ph-ink-muted)' }}
                        >
                          {sil.name}
                        </h3>
                        <p className="mt-1 text-xs" style={{ color: 'var(--ph-ink-muted)' }}>
                          {sil.sub}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className="hidden text-[11px] font-bold uppercase tracking-wider sm:inline"
                        style={{ color: 'var(--ph-teal)' }}
                      >
                        {sil.count}
                      </span>
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                        style={{
                          borderColor: isSelected ? 'var(--ph-pink)' : 'var(--ph-border-strong)',
                          backgroundColor: isSelected ? 'var(--ph-pink)' : 'transparent',
                          color: isSelected ? '#FFFFFF' : 'var(--ph-ink)',
                        }}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Craftsmanship + Interactive Occasion Look Stylist */}
      <section
        className="overflow-hidden border-b py-20 sm:py-28"
        style={{
          borderColor: 'var(--ph-border)',
          backgroundColor: 'var(--ph-surface-alt)',
          color: 'var(--ph-ink)',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Crisp Craftsmanship Frame (Zero scroll-linked JS overhead) */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border bg-[#1B1618] shadow-xl"
                style={{ borderColor: 'var(--ph-border-strong)' }}
              >
                <img
                  src="/images/pehnava/tassel-mules.jpg"
                  alt="Artisanal Jaipur jutti embroidery and cushioned footbed detail"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(20,14,17,0.9) 100%)',
                  }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDE68A]">
                    Handcrafted in Jaipur
                  </p>
                  <p className="mt-1 text-base font-extrabold">Zero Shoe-Bite Comfort Engineering</p>
                </div>
              </motion.div>

              {/* 3 Animated Craftsmanship Pillars */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {CRAFT_LAYERS.map((c, idx) => (
                  <motion.div
                    key={c.num}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex items-start gap-3 rounded-2xl border p-3.5"
                    style={{
                      borderColor: 'var(--ph-border)',
                      backgroundColor: 'var(--ph-surface)',
                    }}
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--ph-teal)' }} />
                    <div>
                      <p className="text-xs font-extrabold">{c.title}</p>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
                        {c.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Interactive "Style Your Occasion" Pairing Matcher */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: 'var(--ph-pink)' }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Occasion Stylist
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Pair your footwear with
                <br />
                <span style={{ color: 'var(--ph-pink)' }}>the perfect stack.</span>
              </h2>

              {/* Animated LayoutId Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {OCCASIONS.map((o, idx) => {
                  const active = idx === occIdx
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setOccIdx(idx)}
                      className="relative rounded-full px-4 py-2 text-xs font-bold transition-colors"
                      style={{ color: active ? 'var(--ph-cta-fg)' : 'var(--ph-ink)' }}
                    >
                      {active && (
                        <motion.span
                          layoutId="pehnava-occ-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: 'var(--ph-cta-bg)' }}
                        />
                      )}
                      <span className="relative z-10">{o.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Curated 2-Piece Pairing Card */}
              <motion.div
                key={activeOcc.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-6 rounded-[2rem] border p-5 sm:p-7"
                style={{
                  borderColor: 'var(--ph-border-strong)',
                  backgroundColor: 'var(--ph-surface)',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--ph-teal)' }}>
                      {activeOcc.mood}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--ph-ink-muted)' }}>
                      {activeOcc.note}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[pair1, pair2].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl border p-3"
                      style={{ borderColor: 'var(--ph-border)', backgroundColor: 'var(--ph-bg)' }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover object-center"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ph-pink)' }}>
                          {item.categoryLabel}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs font-extrabold">{item.name}</p>
                        <p className="mt-1 text-sm font-extrabold">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: 'var(--ph-border)' }}
                >
                  <div>
                    <p className="text-[11px]" style={{ color: 'var(--ph-ink-muted)' }}>
                      Complete 2-Piece Look · Free Pan-India Shipping
                    </p>
                    <p className="text-xl font-extrabold" style={{ color: 'var(--ph-pink)' }}>
                      ₹{comboTotal.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addLook}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:scale-[1.03]"
                    style={{ backgroundColor: 'var(--ph-cta-bg)', color: 'var(--ph-cta-fg)' }}
                  >
                    <Plus className="h-4 w-4" />
                    Add Complete Look to Bag
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
