import type { BrandConfig, ThemePresetId } from './types'
import { videshiVastraBrand } from './brands/videshi-vastra'
import { modaDonnaBrand } from './brands/moda-donna'
import { nyrahGoldBrand } from './brands/nyrah-gold'
import { karmaCareBrand } from './brands/karma-care'
import { clasaCafeBrand } from './brands/clasa-cafe'
import { topThoughtBrand } from './brands/top-thought'
import { pehnavaBrand } from './brands/pehnava'
import { sampleEthnicBrand } from './brands/sample-royal-ethnic'
import { sampleClinicBrand } from './brands/sample-clinical-trust'

/**
 * Central Brand Registry for Jainova Preview Engine.
 *
 * Adding a new prospect takes ~15 minutes:
 *   1. Duplicate `src/config/brands/videshi-vastra.ts`
 *   2. Add 4-6 images to `public/images/<slug>/`
 *   3. Register the brand below — its subdomain `<subdomain>.jainovatechnologies.com` goes live automatically.
 */
export const BRAND_REGISTRY: BrandConfig[] = [
  videshiVastraBrand,
  modaDonnaBrand,
  nyrahGoldBrand,
  karmaCareBrand,
  clasaCafeBrand,
  topThoughtBrand,
  pehnavaBrand,
  sampleEthnicBrand,
  sampleClinicBrand,
]

export const DEFAULT_BRAND_SLUG = 'videshi-vastra'

const IGNORED_SUBDOMAINS = new Set(['www', 'localhost', '127', 'preview', 'app', ''])

export function extractSubdomainFromHost(hostHeader: string | null | undefined): string | null {
  if (!hostHeader) return null
  const hostname = hostHeader.split(':')[0].toLowerCase().trim()

  // Localhost / IP / single-label host
  if (hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
    return null
  }

  // Handle *.localhost (e.g. videshivastra.localhost:3000)
  if (hostname.endsWith('.localhost')) {
    const sub = hostname.replace('.localhost', '')
    return IGNORED_SUBDOMAINS.has(sub) ? null : sub
  }

  const parts = hostname.split('.')
  if (parts.length < 3) return null

  const candidate = parts[0]
  if (IGNORED_SUBDOMAINS.has(candidate)) return null
  return candidate
}

export function resolveBrand({
  host,
  brandQuery,
  presetOverride,
}: {
  host?: string | null
  brandQuery?: string | null
  presetOverride?: string | null
}): BrandConfig {
  const lookupKey = (brandQuery?.trim().toLowerCase() || extractSubdomainFromHost(host) || '').replace(
    /[^a-z0-9-]/g,
    ''
  )

  let matched =
    BRAND_REGISTRY.find(
      (b) =>
        b.slug === lookupKey ||
        b.subdomain === lookupKey ||
        b.aliases?.includes(lookupKey)
    ) ??
    BRAND_REGISTRY.find((b) => b.slug === DEFAULT_BRAND_SLUG) ??
    BRAND_REGISTRY[0]

  if (
    presetOverride &&
    (presetOverride === 'dark-editorial-luxury' ||
      presetOverride === 'warm-royal-ethnic' ||
      presetOverride === 'clean-clinical-trust' ||
      presetOverride === 'dubai-luxury-jewellery')
  ) {
    matched = {
      ...matched,
      preset: presetOverride as ThemePresetId,
    }
  }

  return matched
}
