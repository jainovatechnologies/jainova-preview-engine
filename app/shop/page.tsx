import { headers } from 'next/headers'
import { resolveBrand } from '@/src/config/brand.config'
import { ShopView } from '@/components/store/shop-view'

export const dynamic = 'force-dynamic'

interface ShopPageProps {
  searchParams: Promise<{
    brand?: string
    preset?: string
    category?: string
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const [hdrs, params] = await Promise.all([headers(), searchParams])
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')

  const brand = resolveBrand({
    host,
    brandQuery: params.brand,
    presetOverride: params.preset,
  })

  return (
    <ShopView
      brand={brand}
      brandQuery={params.brand ?? null}
      initialCategory={params.category ?? null}
    />
  )
}
