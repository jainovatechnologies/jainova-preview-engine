import { headers } from 'next/headers'
import { resolveBrand } from '@/src/config/brand.config'
import { HomeView } from '@/components/store/home-view'

export const dynamic = 'force-dynamic'

interface PageProps {
  searchParams: Promise<{
    brand?: string
    preset?: string
  }>
}

export default async function HomePage({ searchParams }: PageProps) {
  const [hdrs, params] = await Promise.all([headers(), searchParams])
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')

  const brand = resolveBrand({
    host,
    brandQuery: params.brand,
    presetOverride: params.preset,
  })

  return <HomeView brand={brand} brandQuery={params.brand ?? null} />
}
