'use client'

import React, { useState } from 'react'
import type { BrandConfig } from '@/src/config/types'
import { getResolvedTheme } from '@/src/themes/presets'
import { ThemeModeProvider, useThemeMode } from '@/components/theme-context'
import { CartProvider } from '@/components/cart-context'
import { MegaHeader } from './mega-header'
import { CartDrawer } from './cart-drawer'
import { LuxuryFooter } from './luxury-footer'
import { IgCommentDmModal } from '@/components/preview/ig-comment-dm-modal'

interface StoreFrameProps {
  brand: BrandConfig
  brandQuery?: string | null
  children: (ctx: {
    openIgDemo: () => void
  }) => React.ReactNode
}

function StoreFrameInner({ brand, brandQuery, children }: StoreFrameProps) {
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
      <MegaHeader
        brand={brand}
        theme={preset}
        brandQuery={brandQuery}
        onOpenIgDemo={brand.igCommentDm?.enabled ? () => setIgOpen(true) : undefined}
      />

      <main>{children({ openIgDemo: () => setIgOpen(true) })}</main>

      <LuxuryFooter brand={brand} theme={preset} brandQuery={brandQuery} />

      {brand.mode !== 'clinic' && (
        <CartDrawer brand={brand} theme={preset} brandQuery={brandQuery} />
      )}

      {brand.igCommentDm?.enabled && (
        <IgCommentDmModal
          brand={brand}
          theme={preset}
          isOpen={igOpen}
          onClose={() => setIgOpen(false)}
        />
      )}
    </div>
  )
}

export function StoreFrame(props: StoreFrameProps) {
  return (
    <ThemeModeProvider defaultMode={props.brand.defaultColorMode ?? 'light'}>
      <CartProvider brandSlug={props.brand.slug}>
        <StoreFrameInner {...props} />
      </CartProvider>
    </ThemeModeProvider>
  )
}
