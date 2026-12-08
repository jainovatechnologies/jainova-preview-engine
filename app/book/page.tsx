import { headers } from 'next/headers'
import { resolveBrand } from '@/src/config/brand.config'
import { KarmaHomeView } from '@/src/brands/karma-care/karma-home-view'

export const dynamic = 'force-dynamic'

interface BookPageProps {
  searchParams: Promise<{
    brand?: string
  }>
}

export default async function BookPage({ searchParams }: BookPageProps) {
  const [hdrs, params] = await Promise.all([headers(), searchParams])
  const host = hdrs.get('x-forwarded-host') ?? hdrs.get('host')
  resolveBrand({ host, brandQuery: params.brand ?? 'karmacare' })

  return <KarmaHomeView brandQuery={params.brand ?? 'karmacare'} standaloneBooking />
}
