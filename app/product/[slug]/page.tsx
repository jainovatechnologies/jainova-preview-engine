import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { resolveBrand } from '@/src/config/brand.config'
import { ProductDetailView } from '@/components/store/product-detail-view'

export const dynamic = 'force-dynamic'

interface ProductPageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ brand?: string; preset?: string }>
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const [hdrs, routeParams, query] = await Promise.all([headers(), params, searchParams])
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')

  const brand = resolveBrand({
    host,
    brandQuery: query.brand,
    presetOverride: query.preset,
  })

  const product = brand.catalog.items.find(
    (item) => item.slug === routeParams.slug || item.id === routeParams.slug
  )

  if (!product) {
    notFound()
  }

  return (
    <ProductDetailView
      brand={brand}
      product={product}
      brandQuery={query.brand ?? null}
    />
  )
}
