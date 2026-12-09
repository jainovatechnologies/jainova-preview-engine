import type { BrandConfig } from '@/src/config/types'

/**
 * AVIDAY INSTITUTE OF MULTIMEDIA & ANIMATION (Vaishali Nagar, Jaipur)
 * Co-powered by sister creative agency Top Thought (@top_thought_official)
 * Subdomain: aviday.jainovatechnologies.com (or ?brand=aviday)
 */
export const avidayInstituteBrand: BrandConfig = {
  slug: 'aviday-institute',
  subdomain: 'aviday',
  aliases: ['aviday', 'avidayinstitute', 'topthought', 'top-thought', 'topthoughts'],
  preset: 'clean-clinical-trust',
  mode: 'clinic',
  defaultColorMode: 'light',
  brand: {
    name: 'AVIDAY INSTITUTE',
    monogram: 'AI',
    logo: '/images/aviday/logo.png',
    tagline: 'Creativity Se Career Tak · Multimedia, VFX & AI Institute',
    categoryBadge: 'FREE 3-DAY DEMO CLASSES · AMRAPALI CIRCLE, VAISHALI NAGAR',
    announcementText:
      'FREE 3-DAY DEMO CLASSES · VIDEO EDITING · VFX · GRAPHIC DESIGN · AI CREATIVE TOOLS · VAISHALI NAGAR, JAIPUR',
    address: 'E-200, Behind Gupta Store, Amrapali Circle, Vaishali Nagar, Jaipur 302021',
    landmark: 'Amrapali Circle, Vaishali Nagar, Jaipur',
    city: 'Jaipur',
    hours: 'Mon – Sat · 9:00 AM – 9:00 PM',
    whatsappDigits: '919887766658',
    whatsappDisplay: '+91 98877 66658',
    instagramHandle: '@top_thought_official',
    policyLine: '100% Practical Lab Training · Live Agency Exposure via Top Thought',
    policyPills: ['Free 3-Day Demo Classes', '100% Practical Labs', 'Agency Exposure via Top Thought'],
    paymentNote: 'Book your Free 3-Day Demo Class directly via WhatsApp (+91 98877 66658)',
    ratingBadge: '4.3 ★ Google Reviews · Vaishali Nagar',
  },
  hero: {
    eyebrow: 'AVIDAY INSTITUTE × TOP THOUGHT · VAISHALI NAGAR, JAIPUR',
    headline: 'Creativity se',
    headlineHighlight: 'career tak.',
    subheadline:
      '100% practical training in Video Editing, VFX, Graphic Design, Filmmaking & AI Tools — mentored by Kshitij Pandey inside a working Jaipur production studio.',
    image: '/images/aviday/lab-wide.jpg',
    imageAlt: 'Aviday Institute multimedia editing lab in Vaishali Nagar Jaipur',
    primaryCta: 'Book Free 3-Day Demo',
    secondaryCta: 'Explore Programs',
    stats: [
      { value: '3 Days', label: 'Free Practical Demo Classes' },
      { value: '100%', label: 'Hands-On Studio & Lab Training' },
      { value: 'Top Thought', label: 'Live Agency Project Exposure' },
    ],
  },
  catalog: {
    eyebrow: 'CAREER PROGRAMS',
    title: 'Industry-Ready Creative Tracks',
    subtitle: 'Premiere Pro, After Effects, Photoshop, VFX, Podcast Studio & AI Creative Workflows.',
    items: [],
  },
}
