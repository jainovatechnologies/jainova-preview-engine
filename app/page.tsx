import { headers } from 'next/headers'
import { resolveBrand } from '@/src/config/brand.config'
import { HomeView } from '@/components/store/home-view'
import { NyrahHomeView } from '@/src/brands/nyrah-gold/nyrah-home-view'
import { VideshiVastraHomeView } from '@/src/brands/videshi-vastra/vv-home-view'
import { KarmaHomeView } from '@/src/brands/karma-care/karma-home-view'
import { ClasaHomeView } from '@/src/brands/clasa-cafe/clasa-home-view'
import { TTHomeView } from '@/src/brands/top-thought/tt-home-view'
import { PehnavaHomeView } from '@/src/brands/pehnava/pehnava-home-view'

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

  if (brand.slug === 'pehnava') {
    return <PehnavaHomeView brandQuery={params.brand ?? null} />
  }

  if (brand.slug === 'top-thought') {
    return <TTHomeView brandQuery={params.brand ?? null} />
  }

  if (brand.slug === 'clasa-cafe') {
    return <ClasaHomeView brandQuery={params.brand ?? null} />
  }

  if (brand.slug === 'karma-care') {
    return <KarmaHomeView brandQuery={params.brand ?? null} />
  }

  if (brand.slug === 'nyrah-gold') {
    return <NyrahHomeView brand={brand} brandQuery={params.brand ?? null} />
  }

  if (brand.slug === 'videshi-vastra') {
    return <VideshiVastraHomeView brand={brand} brandQuery={params.brand ?? null} />
  }

  return <HomeView brand={brand} brandQuery={params.brand ?? null} />
}
