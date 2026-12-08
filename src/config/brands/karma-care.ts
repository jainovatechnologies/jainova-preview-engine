import type { BrandConfig } from '@/src/config/types'

/**
 * KARMA CARE — Inclusive Mental Health Sanctuary (Vasant Vihar, New Delhi + Online Pan-India)
 * Subdomain: karmacare.jainovatechnologies.com (or ?brand=karmacare)
 *
 * Uses dedicated bespoke sanctuary architecture in `src/brands/karma-care/`.
 */
export const karmaCareBrand: BrandConfig = {
  slug: 'karma-care',
  subdomain: 'karmacare',
  aliases: ['karma-care', 'karma', 'karmacarein'],
  preset: 'clean-clinical-trust',
  mode: 'clinic',
  defaultColorMode: 'light',
  brand: {
    name: 'karma care.',
    monogram: 'KC',
    logo: '/images/karma-care/logo.png',
    tagline: 'Karma Center for Counselling & Well-being',
    categoryBadge: '4.7 ★ (63 GOOGLE REVIEWS) · VASANT VIHAR & ONLINE',
    announcementText:
      'QUEER & TRANS AFFIRMATIVE · TRAUMA-INFORMED · SLIDING SCALE ACCESSIBILITY · VASANT VIHAR, NEW DELHI & ONLINE PAN-INDIA',
    address: 'F7/7, Block F, Vasant Vihar, New Delhi 110057',
    landmark: 'Vasant Vihar, New Delhi & Online',
    city: 'New Delhi',
    hours: 'Mon – Sat · 10:00 AM – 8:00 PM (By Appointment)',
    whatsappDigits: '919821477730',
    whatsappDisplay: '+91 98214 77730',
    instagramHandle: '@karmacare.in',
    policyLine: '100% Confidential · Queer & Trans Affirmative · Sliding Scale Available',
    policyPills: [
      'Queer & Trans Affirmative',
      'Trauma-Informed Care',
      'Sliding Scale Available',
    ],
    paymentNote: 'Strictly confidential sessions · Sliding scale available upon request · Online & In-Person',
    ratingBadge: '4.7 ★ (63 Google Reviews)',
  },
  hero: {
    eyebrow: '4.7 ★ (63 GOOGLE REVIEWS) · VASANT VIHAR & ONLINE PAN-INDIA',
    headline: 'A warm, affirming space',
    headlineHighlight: 'built for people often unseen.',
    subheadline:
      'You don’t have to carry it all alone. Karma Care is a queer & trans affirmative, sex-positive, kink & poly affirmative, trauma-informed counselling and psychiatry sanctuary.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Warm sunlit therapy room with natural textures and indoor plants',
    primaryCta: 'Find Your Therapist',
    secondaryCta: 'Book a Session',
    stats: [
      { value: '4.7 ★', label: '63 Verified Google Reviews' },
      { value: '13+ Yrs', label: 'Clinical & Affirmative Practice' },
      { value: 'Sliding Scale', label: 'Financial Accessibility' },
    ],
  },
  catalog: {
    eyebrow: 'CARE PATHWAYS',
    title: 'Thoughtful Mental Health Care',
    subtitle: 'Confidential 50-minute sessions in Vasant Vihar, New Delhi or online across India.',
    items: [],
  },
}
