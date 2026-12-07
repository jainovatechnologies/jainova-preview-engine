'use client'

import React, { useState } from 'react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import { THEME_PRESETS } from '@/src/themes/presets'
import { StoreFrame } from './store-frame'
import { EditorialHero } from './editorial-hero'
import { CategoryBento } from './category-bento'
import { FeaturedArrivals } from './featured-arrivals'
import { Lookbook3DCarousel } from './lookbook-3d-carousel'
import { BrandStorySplit } from './brand-story-split'
import { ReviewsMarquee } from './reviews-marquee'
import { ClinicBookingWidget } from '@/components/preview/clinic-booking-widget'

interface HomeViewProps {
  brand: BrandConfig
  brandQuery?: string | null
}

export function HomeView({ brand, brandQuery }: HomeViewProps) {
  const [selectedClinicService, setSelectedClinicService] = useState<CatalogItem>(
    brand.catalog.items[0]
  )

  const handleSelectClinicService = (item: CatalogItem) => {
    setSelectedClinicService(item)
    document.getElementById('appointment-desk')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <StoreFrame brand={brand} brandQuery={brandQuery}>
      {({ openIgDemo }) => (
        <>
          <EditorialHero
            brand={brand}
            brandQuery={brandQuery}
            onOpenIgDemo={brand.igCommentDm?.enabled ? openIgDemo : undefined}
          />

          {brand.mode !== 'clinic' && (
            <CategoryBento brand={brand} brandQuery={brandQuery} />
          )}

          <FeaturedArrivals
            brand={brand}
            brandQuery={brandQuery}
            selectedClinicServiceId={selectedClinicService?.id}
            onSelectClinicService={handleSelectClinicService}
          />

          {brand.mode === 'clinic' && selectedClinicService ? (
            <ClinicBookingWidget
              brand={brand}
              theme={THEME_PRESETS[brand.preset]}
              selectedService={selectedClinicService}
              onSelectService={setSelectedClinicService}
            />
          ) : (
            <Lookbook3DCarousel
              brand={brand}
              brandQuery={brandQuery}
              onOpenIgDemo={brand.igCommentDm?.enabled ? openIgDemo : undefined}
            />
          )}

          <BrandStorySplit brand={brand} />

          <ReviewsMarquee
            brand={brand}
            onOpenIgDemo={brand.igCommentDm?.enabled ? openIgDemo : undefined}
          />
        </>
      )}
    </StoreFrame>
  )
}
