import type { BrandConfig } from '@/src/config/types'

/**
 * PEHNAVA PURE ETHNICITY (पहनावा) — Handcrafted Jaipur Footwear & Everyday/Festive Jewellery
 * 4 Physical Stores in Jaipur (Johari Bazar #168, Tripoliya Bazar #195, Pacific Mall #33, City Bazar)
 * Subdomain: pehnava.jainovatechnologies.com (or ?brand=pehnava)
 */
export const pehnavaBrand: BrandConfig = {
  slug: 'pehnava',
  subdomain: 'pehnava',
  aliases: ['pehnava', 'pehnava-pure-ethnicity', 'pehnava_pure_ethnicity', 'pehnavajaipur'],
  preset: 'warm-royal-ethnic',
  mode: 'ecommerce',
  defaultColorMode: 'light',
  brand: {
    name: 'PEHNAVA',
    monogram: 'PE',
    logo: '/images/pehnava/logo.jpg',
    tagline: 'Pure Ethnicity · Handcrafted Footwear & Jewellery, Jaipur',
    categoryBadge: '4 STORES IN JAIPUR · JOHARI BAZAR #168 · PAN-INDIA SHIPPING',
    announcementText:
      'पहनावा PURE ETHNICITY · 4 STORES IN JAIPUR · FREE PAN-INDIA SHIPPING ABOVE ₹1,499 · TRANSPARENT FIXED PRICING',
    address: 'Shop No. 168, Opp. Bank of Baroda, Johri Bazar, Jaipur 302003',
    landmark: 'Johri Bazar · Tripoliya Bazar · Pacific Mall · City Bazar',
    city: 'Jaipur',
    hours: 'Open Daily · 9:30 AM – 10:30 PM',
    whatsappDigits: '919829730092',
    whatsappDisplay: '+91 98297 30092',
    instagramHandle: '@pehnava_pure_ethnicity',
    policyLine: 'Transparent Fixed Pricing · Handcrafted in Jaipur · Pan-India Express Shipping',
    policyPills: ['4 Jaipur Boutiques', 'Fixed Transparent Pricing', 'Pan-India Shipping'],
    paymentNote: 'Secure Online Checkout (UPI, Cards & COD) · Pan-India Express Shipping & 7-Day Size Exchange',
    ratingBadge: 'Meta Verified · Visited by Jaipur Royalty',
  },
  hero: {
    eyebrow: 'पहनावा · PURE ETHNICITY · 4 STORES IN JAIPUR',
    headline: 'Handcrafted Jaipur juttis,',
    headlineHighlight: 'mojris & timeless bangles.',
    subheadline:
      'From Johari Bazar Shop #168 to your doorstep across India — artisanal footwear for women, men & kids paired with everyday and festive jewellery.',
    image: '/images/pehnava/pearl-mules.jpg',
    imageAlt: 'Pehnava Pure Ethnicity handcrafted pearl and mirror slip-on mules in Jaipur',
    primaryCta: 'Shop Collection',
    secondaryCta: 'Watch Store Reels',
    stats: [
      { value: '4 Stores', label: 'Across Pink City Jaipur' },
      { value: '100%', label: 'Handcrafted Artisan Finish' },
      { value: 'Fixed ₹', label: 'Transparent Online Pricing' },
    ],
  },
  catalog: {
    eyebrow: 'TRANSPARENT FIXED PRICING',
    title: 'Footwear & Curated Jewellery',
    subtitle: 'Handcrafted Punjabi & Rajasthani juttis, bridal mules, men’s & kids’ mojris, and bangle stacks.',
    items: [],
  },
}
