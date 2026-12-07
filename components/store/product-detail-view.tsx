'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronRight,
  ShoppingBag,
  Zap,
  Ruler,
  Truck,
  ShieldCheck,
  ChevronDown,
  X,
  Heart,
  Check,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { StoreFrame } from './store-frame'
import { useCart } from '@/components/cart-context'
import { buildWhatsAppUrl, formatPrice, formatTabbyInstallment } from '@/lib/utils'

interface ProductDetailViewProps {
  brand: BrandConfig
  product: CatalogItem
  brandQuery?: string | null
}

function ProductDetailInner({ brand, product, brandQuery }: ProductDetailViewProps) {
  const router = useRouter()
  const { addItem, toggleWishlist, isWishlisted } = useCart()

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image]
  const isSinglePhoto = gallery.length === 1
  const [activeImage, setActiveImage] = useState(gallery[0])
  const [isDetailZoom, setIsDetailZoom] = useState(false)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] ?? product.sizes?.[0] ?? 'L')
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] ?? '')
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'fit' | 'delivery' | null>('fabric')
  const [pincode, setPincode] = useState('')
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null)

  const qs = brandQuery ? `?brand=${encodeURIComponent(brandQuery)}` : ''
  const wish = isWishlisted(product.id)
  const discountPct =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : null

  const related = brand.catalog.items.filter((i) => i.id !== product.id).slice(0, 4)

  const handleBuyNow = () => {
    addItem(product, selectedSize, false, selectedColor || undefined)
    router.push(`/checkout${qs}`)
  }

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = pincode.replace(/\D/g, '')
    if (clean.length !== 6) {
      setDeliveryResult('Please enter a valid 6-digit Indian pincode.')
      return
    }
    const isJaipur = clean.startsWith('302')
    setDeliveryResult(
      isJaipur
        ? `Same-Day / Next-Day Express Delivery available to ${clean} (Jaipur) or pick up at WTP Mall Shop S14.`
        : `Insured Pan-India Prepaid Delivery to ${clean} in 3–4 business days via Bluedart / Delhivery Air.`
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
        <Link href={`/${qs}`} className="hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/shop${qs}`} className="hover:underline">
          Shop
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span style={{ color: 'var(--ink)' }}>{product.name}</span>
      </nav>

      {/* Main 2-Column PDP Layout */}
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Multi-Angle / Fabric-Detail Image Gallery (Never Unrelated Garments) */}
        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-12">
            {/* Thumbnails */}
            <div className="order-2 flex gap-2.5 overflow-x-auto sm:order-1 sm:col-span-2 sm:flex-col">
              {isSinglePhoto ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsDetailZoom(false)}
                    className="relative aspect-[3/4] w-20 sm:w-full shrink-0 overflow-hidden border transition-opacity"
                    style={{
                      borderColor: !isDetailZoom ? 'var(--ink)' : 'var(--border)',
                      opacity: !isDetailZoom ? 1 : 0.65,
                    }}
                  >
                    <img
                      src={gallery[0]}
                      alt={`${product.name} full view`}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/65 py-0.5 text-center text-[8px] font-bold uppercase tracking-wider text-white">
                      Full
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDetailZoom(true)}
                    className="relative aspect-[3/4] w-20 sm:w-full shrink-0 overflow-hidden border transition-opacity"
                    style={{
                      borderColor: isDetailZoom ? 'var(--ink)' : 'var(--border)',
                      opacity: isDetailZoom ? 1 : 0.65,
                    }}
                  >
                    <img
                      src={gallery[0]}
                      alt={`${product.name} fabric detail`}
                      className="h-full w-full scale-150 object-cover object-center"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/65 py-0.5 text-center text-[8px] font-bold uppercase tracking-wider text-white">
                      Detail
                    </span>
                  </button>
                </>
              ) : (
                gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImage(imgUrl)
                      setIsDetailZoom(false)
                    }}
                    className="aspect-[3/4] w-20 sm:w-full shrink-0 overflow-hidden border transition-opacity"
                    style={{
                      borderColor: activeImage === imgUrl ? 'var(--ink)' : 'var(--border)',
                      opacity: activeImage === imgUrl ? 1 : 0.65,
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} angle ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))
              )}
            </div>

            {/* Main Editorial Frame */}
            <div
              className="order-1 sm:order-2 sm:col-span-10 aspect-[3/4] overflow-hidden border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-elevated)' }}
            >
              <img
                src={activeImage}
                alt={product.name}
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  isDetailZoom ? 'scale-150 object-center' : 'object-top'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--badge-ink)' }}>
                {product.category} {product.badge ? `· ${product.badge}` : ''}
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Heart className={`h-4 w-4 ${wish ? 'fill-red-600 text-red-600' : ''}`} />
                {wish ? 'Saved' : 'Save'}
              </button>
            </div>

            <h1 className="font-heading mt-2 text-3xl sm:text-5xl leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-extrabold">
                {formatPrice(product.price, brand.brand.currency)}
              </span>
              {product.mrp && product.mrp > product.price && (
                <>
                  <span className="text-base line-through opacity-50">
                    {formatPrice(product.mrp, brand.brand.currency)}
                  </span>
                  {discountPct && (
                    <span
                      className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-ink)' }}
                    >
                      Save {discountPct}%
                    </span>
                  )}
                </>
              )}
            </div>

            {(product.karat || product.weightGrams) && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                {product.karat && (
                  <span
                    className="border px-2.5 py-1"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    Purity: {product.karat}
                  </span>
                )}
                {product.weightGrams && (
                  <span
                    className="border px-2.5 py-1"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--badge-bg)',
                      color: 'var(--badge-ink)',
                    }}
                  >
                    Net Gold Weight: {product.weightGrams}
                  </span>
                )}
              </div>
            )}

            {brand.brand.tabbyEnabled && (
              <div
                className="mt-4 flex items-center justify-between border px-4 py-3 text-xs"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>
                    Split into <strong>4 interest-free payments of {formatTabbyInstallment(product.price)}</strong> with{' '}
                    <strong style={{ color: 'var(--accent)' }}>Tabby</strong>
                  </span>
                </div>
              </div>
            )}

            <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {brand.mode === 'jewellery'
                ? 'UAE VAT Included · Certified Hallmarked Gold · Complimentary Branded Gift'
                : 'Inclusive of all taxes · Verified Authentic Quality'}
            </p>

            <p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {product.description}
            </p>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                  Colour: <strong style={{ color: 'var(--ink)' }}>{selectedColor}</strong>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className="border px-3.5 py-1.5 text-xs font-semibold"
                      style={{
                        borderColor: selectedColor === c ? 'var(--ink)' : 'var(--border-strong)',
                        backgroundColor: selectedColor === c ? 'var(--surface-elevated)' : 'transparent',
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Size Guide Modal Trigger */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    Select Size: <strong style={{ color: 'var(--ink)' }}>{selectedSize}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4"
                    style={{ color: 'var(--ink)' }}
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className="min-w-[54px] flex-1 border py-3 text-xs font-bold transition-colors"
                      style={{
                        borderColor: selectedSize === sz ? 'var(--ink)' : 'var(--border-strong)',
                        backgroundColor: selectedSize === sz ? 'var(--accent)' : 'var(--surface)',
                        color: selectedSize === sz ? 'var(--accent-ink)' : 'var(--ink)',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Action Buttons */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => addItem(product, selectedSize, true, selectedColor || undefined)}
                className="flex items-center justify-center gap-2 border py-4 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-85"
                style={{
                  borderColor: 'var(--ink)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Zap className="h-4 w-4" />
                {brand.mode === 'jewellery'
                  ? 'Checkout (Card / Tabby)'
                  : brand.brand.codEnabled
                    ? 'Buy Now (UPI / COD)'
                    : 'Buy Now (Prepaid)'}
              </button>
            </div>

            {brand.mode === 'jewellery' && (
              <a
                href={buildWhatsAppUrl(
                  brand.brand.whatsappDigits,
                  `Hello ${brand.brand.name} 👋\nI'd like to order / verify today's live gold price for:\n\n• ${product.name}\n• Purity: ${product.karat ?? '18K'}\n• Weight: ${product.weightGrams ?? 'Standard'}\n• Size / Length: ${selectedSize}\n• Indicative Price: ${formatPrice(product.price, brand.brand.currency)}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 border py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-85"
                style={{
                  borderColor: 'var(--accent)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <MessageCircle className="h-4 w-4" />
                Order / Verify Live Price on WhatsApp ({brand.brand.whatsappDisplay})
              </a>
            )}

            {/* Delivery Estimator (UAE Insured Delivery for Jewellery, Pincode for India) */}
            <div
              className="mt-6 border p-4"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              {brand.mode === 'jewellery' ? (
                <>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <Truck className="h-4 w-4" />
                    Next-Day Insured UAE Delivery
                  </p>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    Insured doorstep delivery across Dubai, Abu Dhabi, Sharjah, Ajman &amp; all 7
                    Emirates, or collect in person at {brand.brand.landmark}.
                  </p>
                </>
              ) : (
                <>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <Truck className="h-4 w-4" />
                    Pan-India Express Delivery Estimator
                  </p>
                  <form onSubmit={handleCheckPincode} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Enter 6-digit pincode (e.g. 302017)"
                      className="w-full border px-3 py-2 text-xs outline-none"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink)',
                      }}
                    />
                    <button
                      type="submit"
                      className="shrink-0 border px-4 py-2 text-[11px] font-bold uppercase tracking-wider"
                      style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
                    >
                      Check
                    </button>
                  </form>
                  {deliveryResult && (
                    <p className="mt-2.5 flex items-start gap-1.5 text-xs" style={{ color: 'var(--badge-ink)' }}>
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{deliveryResult}</span>
                    </p>
                  )}
                </>
              )}
            </div>

            {/* Specs / Sizing / Delivery Accordions */}
            <div className="mt-6 divide-y border-y" style={{ borderColor: 'var(--border)' }}>
              {[
                {
                  id: 'fabric' as const,
                  title:
                    brand.mode === 'jewellery'
                      ? 'Gold Purity & Certification'
                      : 'Fabric & Craftsmanship',
                  content:
                    product.fabric ??
                    'Verified authentic craftsmanship inspected at our flagship showroom before dispatch.',
                },
                {
                  id: 'fit' as const,
                  title:
                    brand.mode === 'jewellery' ? 'Sizing & Comfort' : 'Fit & Silhouette',
                  content:
                    product.fit ??
                    'Precision tailored sizing with in-store adjustments available.',
                },
                {
                  id: 'delivery' as const,
                  title:
                    brand.mode === 'jewellery'
                      ? 'Care & Insured UAE Delivery'
                      : 'Care & Prepaid Shipping Policy',
                  content: `${product.care ?? 'Store in protective pouch.'} · ${brand.brand.paymentNote}`,
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="flex w-full items-center justify-between py-4 text-left text-xs font-bold uppercase tracking-[0.16em]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                        {acc.content}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Try in-store at {brand.brand.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <section className="mt-20 border-t pt-14" style={{ borderColor: 'var(--border)' }}>
        <h2 className="font-heading text-3xl sm:text-4xl">You May Also Like</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link key={item.id} href={`/product/${item.slug}${qs}`} className="group block">
              <div
                className="aspect-[3/4] overflow-hidden border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-elevated)' }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {item.category}
              </p>
              <p className="font-heading mt-1 text-xl group-hover:underline">{item.name}</p>
              <p className="mt-1 text-sm font-bold">{formatPrice(item.price, brand.brand.currency)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Sticky Native-App Mobile Bottom Action Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2.5 border-t px-4 py-3 shadow-2xl backdrop-blur-md lg:hidden"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
        }}
      >
        <div className="min-w-0 pr-1">
          <p className="text-[10px] font-bold uppercase tracking-wider opacity-65">
            {selectedSize}{selectedColor ? ` · ${selectedColor.split(' ')[0]}` : ''}
          </p>
          <p className="text-sm font-extrabold leading-tight">
            {formatPrice(product.price, brand.brand.currency)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, selectedSize, true, selectedColor || undefined)}
          className="flex-1 border py-3 text-[11px] font-bold uppercase tracking-[0.14em]"
          style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
        >
          Add to Bag
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          className="flex-1 py-3 text-[11px] font-bold uppercase tracking-[0.14em]"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          Buy Now
        </button>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-lg border p-6 shadow-2xl"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-heading text-2xl">Korean &amp; Imported Fit Size Guide</h3>
              <button type="button" onClick={() => setSizeGuideOpen(false)} aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
              All measurements are garment chest &amp; length in inches. For a relaxed boxy Korean
              drape, order your true size.
            </p>
            <table className="mt-4 w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-strong)' }}>
                  <th className="py-2 font-bold">Size</th>
                  <th className="py-2 font-bold">Chest (in)</th>
                  <th className="py-2 font-bold">Shoulder (in)</th>
                  <th className="py-2 font-bold">Length (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {(product.sizes?.includes('3XL')
                  ? [
                      ['S', '36', '14.5', '44'],
                      ['M', '38', '15.0', '45'],
                      ['L', '40', '15.5', '45'],
                      ['XL', '42', '16.0', '46'],
                      ['XXL', '44', '16.5', '46'],
                      ['3XL', '46', '17.0', '47'],
                      ['4XL', '48', '17.5', '47'],
                    ]
                  : [
                      ['M', '40 – 42', '18.5', '26.5'],
                      ['L', '42 – 44', '19.5', '27.5'],
                      ['XL', '44 – 46', '20.5', '28.5'],
                      ['XXL', '46 – 48', '21.5', '29.5'],
                    ]
                ).map((row) => (
                  <tr key={row[0]}>
                    <td className="py-2.5 font-bold">{row[0]}</td>
                    <td className="py-2.5">{row[1]}</td>
                    <td className="py-2.5">{row[2]}</td>
                    <td className="py-2.5">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export function ProductDetailView(props: ProductDetailViewProps) {
  return (
    <StoreFrame brand={props.brand} brandQuery={props.brandQuery}>
      {() => <ProductDetailInner {...props} />}
    </StoreFrame>
  )
}
