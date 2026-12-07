'use client'

import React, { useState } from 'react'
import { Sparkles } from 'lucide-react'
import type { BrandConfig } from '@/src/config/types'
import { getResolvedTheme } from '@/src/themes/presets'
import { ThemeModeProvider, useThemeMode } from '@/components/theme-context'
import { CartProvider } from '@/components/cart-context'
import { CartDrawer } from '@/components/store/cart-drawer'
import { LuxuryFooter } from '@/components/store/luxury-footer'
import { IgCommentDmModal } from '@/components/preview/ig-comment-dm-modal'
import { VvSmoothScroll } from './components/vv-smooth-scroll'
import { VvPreloader } from './components/vv-preloader'
import { VvHeader } from './components/vv-header'
import { VvHero } from './components/vv-hero'
import { VvScrollStory } from './components/vv-scroll-story'
import { VvInteractiveIndex } from './components/vv-interactive-index'
import { VvArrivalsGrid } from './components/vv-arrivals-grid'
import { VvReelsLookbook } from './components/vv-reels-lookbook'
import { VvShowroomStory } from './components/vv-showroom-story'

interface VideshiVastraHomeViewProps {
  brand: BrandConfig
  brandQuery?: string | null
}

function VideshiVastraInner({ brand, brandQuery }: VideshiVastraHomeViewProps) {
  const { colorMode } = useThemeMode()
  const { preset, tokens } = getResolvedTheme(brand.preset, colorMode, brand.customAccent)
  const [igOpen, setIgOpen] = useState(false)

  return (
    <div
      className="font-body min-h-screen transition-colors duration-300"
      style={{
        ...(tokens as React.CSSProperties),
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
      }}
    >
      <VvPreloader />
      <VvSmoothScroll />
      <VvHeader brand={brand} brandQuery={brandQuery} />

      <main>
        {/* ACT 1: 100svh Full-Bleed Scroll-Zoom Hero + Kinetic Watermark */}
        <VvHero brand={brand} brandQuery={brandQuery} />

        {/* ACT 2: GSAP Pinned 3-Chapter Curtain-Wipe Scroll Storytelling Stage */}
        <VvScrollStory brand={brand} brandQuery={brandQuery} />

        {/* ACT 3: Awwwards Cursor-Floating Silhouette Index (Swipeable Rail on Mobile) */}
        <VvInteractiveIndex brand={brand} brandQuery={brandQuery} />

        {/* Kinetic Fashion Typography Ticker */}
        <div
          className="overflow-hidden border-b py-5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap font-heading text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] opacity-85">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="inline-flex items-center gap-12">
                <span>SEOUL SILHOUETTES</span>
                <span className="text-[#C9A96E]">✦</span>
                <span>WTP MALL JAIPUR</span>
                <span className="text-[#C9A96E]">✦</span>
                <span>IMPORTED SUEDE &amp; LEATHER</span>
                <span className="text-[#C9A96E]">✦</span>
                <span>PREPAID PAN-INDIA EXPRESS</span>
                <span className="text-[#C9A96E]">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ACT 4: 2-Col Mobile / 4-Col Desktop Featured Arrivals Grid */}
        <VvArrivalsGrid brand={brand} brandQuery={brandQuery} />

        {/* ACT 5: Infinite Auto-Playing 3D Reels Lookbook Carousel */}
        <VvReelsLookbook brand={brand} brandQuery={brandQuery} />

        {/* ACT 6: GSAP Clip-Path WTP Mall Showroom Finale & Reviews */}
        <VvShowroomStory brand={brand} />
      </main>

      <LuxuryFooter brand={brand} theme={preset} brandQuery={brandQuery} />
      <CartDrawer brand={brand} theme={preset} brandQuery={brandQuery} />

      {/* Discreet Bottom-Left Floating Automation Pill (Keeps Storefront 100% Authentic) */}
      {brand.igCommentDm?.enabled && (
        <>
          <button
            type="button"
            onClick={() => setIgOpen(true)}
            className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor:
                colorMode === 'dark' ? 'rgba(17,17,20,0.92)' : 'rgba(255,255,255,0.92)',
              color: 'var(--ink)',
            }}
          >
            <Sparkles className="h-3 w-3" style={{ color: 'var(--badge-ink)' }} />
            Preview Automation
          </button>

          <IgCommentDmModal
            brand={brand}
            theme={preset}
            isOpen={igOpen}
            onClose={() => setIgOpen(false)}
          />
        </>
      )}
    </div>
  )
}

export function VideshiVastraHomeView(props: VideshiVastraHomeViewProps) {
  return (
    <ThemeModeProvider defaultMode={props.brand.defaultColorMode ?? 'light'}>
      <CartProvider brandSlug={props.brand.slug}>
        <VideshiVastraInner {...props} />
      </CartProvider>
    </ThemeModeProvider>
  )
}
