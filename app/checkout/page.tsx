import { headers } from 'next/headers'
import { resolveBrand } from '@/src/config/brand.config'
import { CheckoutView } from '@/components/store/checkout-view'

export const dynamic = 'force-dynamic'

interface CheckoutPageProps {
  searchParams: Promise<{
    brand?: string
    preset?: string
  }>
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const [hdrs, params] = await Promise.all([headers(), searchParams])
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')

  const brand = resolveBrand({
    host,
    brandQuery: params.brand,
    presetOverride: params.preset,
  })

  return <CheckoutView brand={brand} brandQuery={params.brand ?? null} />
}
