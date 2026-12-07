'use client'

import React from 'react'
import type { BrandConfig } from '@/src/config/types'
import { getResolvedTheme } from '@/src/themes/presets'
import { ThemeModeProvider, useThemeMode } from '@/components/theme-context'
import { CartProvider } from '@/components/cart-context'
import { CartDrawer } from '@/components/store/cart-drawer'
import { NyrahSmoothScroll } from './components/nyrah-smooth-scroll'
import { NyrahHeader } from './components/nyrah-header'
import { NyrahHero } from './components/nyrah-hero'
import { NyrahHorizontalGallery } from './components/nyrah-horizontal-gallery'
import { NyrahVaultGrid } from './components/nyrah-vault-grid'
import { NyrahGoldCalculator } from './components/nyrah-gold-calculator'
import { NyrahAtelierReviews } from './components/nyrah-atelier-reviews'
import { NyrahFooter } from './components/nyrah-footer'

interface NyrahHomeViewProps {
  brand: BrandConfig
  brandQuery?: string | null
}

function NyrahHomeInner({ brand, brandQuery }: NyrahHomeViewProps) {
  const { colorMode } = useThemeMode()
  const { preset, tokens } = getResolvedTheme(brand.preset, colorMode, brand.customAccent)

  return (
    <div
      className="font-body min-h-screen transition-colors duration-300"
      style={{
        ...(tokens as React.CSSProperties),
        backgroundColor: 'var(--bg)',
        color: 'var(--ink)',
      }}
    >
      <NyrahSmoothScroll />
      <NyrahHeader brand={brand} brandQuery={brandQuery} />

      <main>
        <NyrahHero brand={brand} brandQuery={brandQuery} />
        <NyrahHorizontalGallery brand={brand} brandQuery={brandQuery} />
        <NyrahVaultGrid brand={brand} brandQuery={brandQuery} />
        <NyrahGoldCalculator brand={brand} />
        <NyrahAtelierReviews brand={brand} />
      </main>

      <NyrahFooter brand={brand} brandQuery={brandQuery} />
      <CartDrawer brand={brand} theme={preset} brandQuery={brandQuery} />
    </div>
  )
}

export function NyrahHomeView(props: NyrahHomeViewProps) {
  return (
    <ThemeModeProvider defaultMode={props.brand.defaultColorMode ?? 'light'}>
      <CartProvider brandSlug={props.brand.slug}>
        <NyrahHomeInner {...props} />
      </CartProvider>
    </ThemeModeProvider>
  )
}
