import type { BrandConfig } from '@/src/config/types'

/**
 * TOP THOUGHT (@top_thought_official) — Digital Marketing, Branding, Content & Podcast Agency (Jaipur)
 * Subdomain: topthought.jainovatechnologies.com (or ?brand=topthought)
 */
export const topThoughtBrand: BrandConfig = {
  slug: 'top-thought',
  subdomain: 'topthought',
  aliases: ['topthought', 'topthoughts', 'top-thought', 'top_thought_official'],
  preset: 'dark-editorial-luxury',
  mode: 'clinic',
  defaultColorMode: 'light',
  brand: {
    name: 'TOP THOUGHT',
    monogram: 'TT',
    logo: '/images/top-thought/logo.jpg',
    tagline: 'Think Digital. Grow Beyond.',
    categoryBadge: 'SOCIAL MEDIA · ADS · BRANDING · CONTENT · WEB & SEO · JAIPUR',
    announcementText:
      'TOP THOUGHT · THINK DIGITAL. GROW BEYOND. · SOCIAL MEDIA · META & GOOGLE ADS · BRANDING · PODCAST & CONTENT STUDIO · JAIPUR',
    address: 'Vaishali Nagar, Jaipur, Rajasthan',
    landmark: 'Jaipur, Rajasthan',
    city: 'Jaipur',
    hours: 'Mon – Sat · 10:00 AM – 8:00 PM',
    whatsappDigits: '918209797459',
    whatsappDisplay: '+91 82097 97459',
    instagramHandle: '@top_thought_official',
    policyLine: 'Full-Stack Creative Agency · In-House Production Studio · ROI-Driven Growth',
    policyPills: ['Social Media & Reels', 'Meta & Google Ads', 'Branding, Web & SEO'],
    paymentNote: 'Book a free 15-minute Brand Growth Audit directly on WhatsApp (+91 82097 97459)',
    ratingBadge: '3.6K+ Community · @top_thought_official',
  },
  hero: {
    eyebrow: 'TOP THOUGHT · DIGITAL MARKETING & PRODUCTION STUDIO · JAIPUR',
    headline: 'Think digital.',
    headlineHighlight: 'Grow beyond.',
    subheadline:
      'We help ambitious Jaipur & Pan-India brands scale with studio-grade Reels, Meta & Google Ads, Branding, Websites & SEO, and predictable Lead Generation.',
    image: '/videos/top-thought/brand-growth.jpg',
    imageAlt: 'Top Thought Jaipur creative production studio and digital marketing agency',
    primaryCta: 'Book Free Brand Audit',
    secondaryCta: 'Watch Our Reels',
    stats: [
      { value: '100K+', label: 'Top Reel Reach' },
      { value: '3.6K+', label: 'Instagram Community' },
      { value: '360°', label: 'Studio + Performance Ads' },
    ],
  },
  catalog: {
    eyebrow: 'AGENCY CAPABILITIES',
    title: 'Everything Your Brand Needs to Scale',
    subtitle: 'In-house production studio meets ROI-driven performance marketing in Jaipur.',
    items: [],
  },
}
