import type { BrandConfig } from '@/src/config/types'

/**
 * CLASA CAFE — Open-Air Courtyard Cafe (Plot No. 742, Ajmer Rd, Nirman Nagar, Jaipur)
 * Subdomain: clasa.jainovatechnologies.com (or ?brand=clasa)
 *
 * Uses dedicated bespoke day-to-night storytelling architecture in `src/brands/clasa-cafe/`.
 */
export const clasaCafeBrand: BrandConfig = {
  slug: 'clasa-cafe',
  subdomain: 'clasa',
  aliases: ['clasa', 'clasacafe', 'clasa-jaipur', 'clasa_cafe'],
  preset: 'dark-editorial-luxury',
  mode: 'ecommerce',
  defaultColorMode: 'dark',
  brand: {
    name: 'CLASA CAFE',
    monogram: 'CC',
    logo: '/images/clasa/logo.jpg',
    tagline: 'Coffee, chai, and good vibes.',
    categoryBadge: '4.6 ★ (91 GOOGLE REVIEWS) · NIRMAN NAGAR, JAIPUR',
    announcementText:
      'NOW OPEN FROM 10 AM DAILY · PLOT 742, AJMER RD, NIRMAN NAGAR, JAIPUR · DIRECT TABLE RESERVATIONS',
    address: 'Plot No. 742, Ajmer Rd, Rani Sati Nagar, Nirman Nagar, Jaipur 302019',
    landmark: 'Rani Sati Nagar, Nirman Nagar, Jaipur',
    city: 'Jaipur',
    hours: 'Mon – Sun · 10:00 AM – 11:00 PM',
    whatsappDigits: '918559976166',
    whatsappDisplay: '+91 85599 76166',
    instagramHandle: '@clasa_cafe',
    policyLine: '100% Vegetarian Kitchen · Direct Table Reservations · Zero Commission',
    policyPills: ['Open 10 AM – 11 PM', '4.6 ★ Google (91 Reviews)', 'Courtyard & Canopy Seating'],
    paymentNote: 'Direct WhatsApp table booking & takeaway pre-order · Avg. ₹400 for two',
    ratingBadge: '4.6 ★ (91 Google Reviews)',
  },
  hero: {
    eyebrow: '4.6 ★ (91 GOOGLE REVIEWS) · PLOT 742, NIRMAN NAGAR, JAIPUR',
    headline: 'Coffee, chai &',
    headlineHighlight: 'slow Jaipur evenings.',
    subheadline:
      'An open-air courtyard at Plot 742, Ajmer Road — where sunlit scalloped canopies pour fresh rosette cappuccinos from 10 AM, and warm Edison fairy lights carry conversations till 11 PM.',
    image: '/images/clasa/facade-lit.jpg',
    imageAlt: 'Clasa Cafe illuminated container facade, draped canopy and lush palms in Jaipur',
    primaryCta: 'Reserve Your Courtyard Table',
    secondaryCta: 'Explore Menu',
    stats: [
      { value: '4.6 ★', label: '91 Verified Google Reviews' },
      { value: '10 AM – 11 PM', label: 'Open Daily in Nirman Nagar' },
      { value: '₹400', label: 'Average for Two' },
    ],
  },
  catalog: {
    eyebrow: 'FRESHLY MADE TO ORDER',
    title: 'Signatures, Brews & Courtyard Favourites',
    subtitle: 'Specialty coffee, ₹30 masala chai, Lemon Coriander Rice Bowls, pastas & snacks.',
    items: [],
  },
}
