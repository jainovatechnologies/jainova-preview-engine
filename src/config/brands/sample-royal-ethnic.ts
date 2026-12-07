import type { BrandConfig } from '@/src/config/types'

/**
 * Starter template for Preset 2: Warm Royal Ethnic
 * Preview locally with: /?brand=royal-ethnic
 */
export const sampleEthnicBrand: BrandConfig = {
  slug: 'royal-ethnic',
  subdomain: 'royalethnic',
  aliases: ['ethnic', 'boutique'],
  preset: 'warm-royal-ethnic',
  mode: 'ecommerce',
  defaultColorMode: 'light',
  brand: {
    name: 'ZARIYA COUTURE',
    monogram: 'ZC',
    tagline: 'Handcrafted Bridal Lehengas & Jaipur Couture',
    categoryBadge: 'ROYAL BRIDAL & ETHNIC STUDIO',
    announcementText:
      'WORLDWIDE INSURED SHIPPING · CUSTOM BLOUSE TAILORING · MI ROAD FLAGSHIP ATELIER, JAIPUR',
    address: 'MI Road, Panch Batti, Jaipur, Rajasthan',
    landmark: 'MI Road Flagship Atelier',
    city: 'Jaipur',
    hours: 'Open Daily · 11:00 AM – 8:30 PM',
    whatsappDigits: '919587457977',
    whatsappDisplay: '+91 95874 57977',
    instagramHandle: '@zariyacouture',
    policyLine: 'Worldwide Insured Shipping · Custom Blouse Tailoring',
    policyPills: [
      'Hand-Embroidered Zardozi',
      'Video Call Trousseau Styling',
      'Pan-India & Global Dispatch',
    ],
    upiLabel: 'zariyacouture@upi',
    paymentNote: 'Prepaid Booking (UPI / Cards) · Custom Measurements Confirmed on WhatsApp',
    freeShippingThreshold: 5000,
  },
  hero: {
    eyebrow: 'JAIPUR HERITAGE ATELIER · FESTIVE & BRIDAL 2026',
    headline: 'Heirloom Zari.',
    headlineHighlight: 'Modern Grace.',
    subheadline:
      'Handwoven silk sarees, gota-patti festive kurtis, and bespoke bridal lehengas crafted by master Jaipur artisans.',
    image: '/images/videshi-vastra/hero-editorial.jpg',
    imageAlt: 'Royal ethnic bridal couture showcase',
    primaryCta: 'Shop Couture Edit',
    secondaryCta: 'Explore Lookbook',
    stats: [
      { value: '100%', label: 'Pure Silk & Hand Embroidery' },
      { value: '7 Days', label: 'Express Custom Tailoring' },
      { value: 'MI Road', label: 'Private Bridal Appointments' },
    ],
  },
  catalog: {
    eyebrow: 'SIGNATURE TROUSSEAU',
    title: 'Festive & Bridal Curations',
    subtitle: 'Select your size or custom tailoring option to reserve via UPI or WhatsApp.',
    items: [
      {
        id: 'zc-sindoor-lehenga',
        slug: 'sindoor-velvet-bridal-lehenga',
        name: 'Sindoor Velvet Bridal Lehenga',
        category: 'Bridal',
        price: 28500,
        mrp: 34000,
        badge: 'Bridal Signature',
        sizes: ['M', 'L', 'XL', 'XXL'],
        spec: 'Micro Velvet · Antique Zardozi',
        description: 'Hand-embellished bridal lehenga paired with double organza dupatta.',
        image:
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'zc-anarkali',
        slug: 'chanderi-gota-patti-anarkali',
        name: 'Chanderi Gota-Patti Anarkali',
        category: 'Festive',
        price: 7800,
        mrp: 9500,
        badge: 'Bestseller',
        sizes: ['M', 'L', 'XL', 'XXL'],
        spec: 'Pure Chanderi Silk · Hand Gota',
        description: 'Ivory and antique gold festive anarkali with scalloped zari dupatta.',
        image:
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'zc-banarasi-saree',
        slug: 'katan-silk-banarasi-saree',
        name: 'Katan Silk Banarasi Saree',
        category: 'Sarees',
        price: 14900,
        mrp: 18500,
        badge: 'Heirloom',
        sizes: ['M', 'L', 'XL', 'XXL'],
        spec: 'Handloom Katan Silk · Unstitched Blouse',
        description: 'Timeless jewel-toned handloom Banarasi drape with kadwa floral motifs.',
        image:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'zc-kurti-set',
        slug: 'royal-maroon-silk-kurti-set',
        name: 'Royal Maroon Silk Kurti Set',
        category: 'Pret',
        price: 4950,
        mrp: 6200,
        badge: 'New Arrival',
        sizes: ['M', 'L', 'XL', 'XXL'],
        spec: 'Tussar Silk Blend · Straight Fit',
        description: 'Effortless evening festive kurta set with hand-beaded neckline.',
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
}
