export type ThemePresetId =
  | 'dark-editorial-luxury'
  | 'warm-royal-ethnic'
  | 'clean-clinical-trust'
  | 'dubai-luxury-jewellery'

export type ColorMode = 'light' | 'dark'

export type BusinessMode = 'ecommerce' | 'clinic' | 'jewellery'

export interface BrandStat {
  label: string
  value: string
}

export interface CategoryTile {
  id: string
  title: string
  subtitle: string
  categoryFilter: string
  itemCountLabel: string
  image: string
  featured?: boolean
}

export interface CatalogItem {
  id: string
  slug: string
  name: string
  category: string
  price: number
  mrp?: number
  badge?: string
  sizes?: string[]
  colors?: string[]
  karat?: string
  weightGrams?: string
  duration?: string
  spec?: string
  fabric?: string
  fit?: string
  care?: string
  description: string
  image: string
  gallery?: string[]
}

export interface LookbookSlide {
  id: string
  title: string
  subtitle: string
  tag: string
  viewsLabel: string
  image: string
  reelUrl?: string
  productSlug: string
  productName: string
  productPrice: number
}

export interface BrandStory {
  eyebrow: string
  headline: string
  body: string[]
  highlights: { title: string; desc: string }[]
  image: string
  secondaryImage: string
}

export interface CustomerReview {
  id: string
  name: string
  city: string
  rating: number
  item: string
  quote: string
  verifiedLabel: string
}

export interface IgCommentDmConfig {
  enabled: boolean
  triggerLabel: string
  handle: string
  reelTitle: string
  reelViews: string
  sampleComment: string
  featuredProductId: string
  dmHeadline: string
  dmSubtext: string
  ownerPitchNote: string
}

export interface ClinicBookingConfig {
  enabled: boolean
  doctorOrLead: string
  consultationLabel: string
  consultationFee: number
  slots: string[]
  days: string[]
}

export interface BrandConfig {
  slug: string
  subdomain: string
  aliases?: string[]
  preset: ThemePresetId
  mode: BusinessMode
  defaultColorMode?: ColorMode
  customAccent?: string
  brand: {
    name: string
    monogram: string
    logo?: string
    tagline: string
    categoryBadge: string
    announcementText: string
    address: string
    landmark: string
    city: string
    hours: string
    whatsappDigits: string
    whatsappDisplay: string
    instagramHandle?: string
    policyLine: string
    policyPills: string[]
    upiLabel?: string
    paymentNote: string
    freeShippingThreshold?: number
    codEnabled?: boolean
    codNote?: string
    ratingBadge?: string
    currency?: 'INR' | 'AED'
    goldRates?: { label: string; rate: string }[]
    tabbyEnabled?: boolean
    uaeEmirates?: string[]
    perks?: { title: string; desc: string }[]
  }
  hero: {
    eyebrow: string
    headline: string
    headlineHighlight: string
    subheadline: string
    image: string
    imageAlt: string
    primaryCta: string
    secondaryCta: string
    stats: BrandStat[]
  }
  categories?: CategoryTile[]
  catalog: {
    eyebrow: string
    title: string
    subtitle: string
    items: CatalogItem[]
  }
  lookbook?: {
    eyebrow: string
    title: string
    subtitle: string
    slides: LookbookSlide[]
  }
  story?: BrandStory
  reviews?: {
    eyebrow: string
    title: string
    ratingSummary: string
    items: CustomerReview[]
  }
  igCommentDm?: IgCommentDmConfig
  clinicBooking?: ClinicBookingConfig
}
