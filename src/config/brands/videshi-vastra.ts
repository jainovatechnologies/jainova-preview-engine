import type { BrandConfig } from '@/src/config/types'

/**
 * VIDESHI VASTRA — Flagship Street-Luxury Menswear Preview
 * Subdomain: videshivastra.jainovatechnologies.com
 *
 * Verified Store: Shop No. S14, Dubai Bazar, WTP Mall (World Trade Park), Malviya Nagar, Jaipur
 * WhatsApp: +91 95874 57977 | Pan India Delivery Available | Prepaid Only (UPI / Cards)
 */
export const videshiVastraBrand: BrandConfig = {
  slug: 'videshi-vastra',
  subdomain: 'videshivastra',
  aliases: ['videshi-vastra', 'videshi'],
  preset: 'dark-editorial-luxury',
  mode: 'ecommerce',
  defaultColorMode: 'light',
  brand: {
    name: 'VIDESHI VASTRA',
    monogram: 'VV',
    logo: '/images/videshi-vastra/logo.jpg',
    tagline: 'Imported Korean & Luxury Menswear',
    categoryBadge: "WINTER '26 DROP · WTP MALL, JAIPUR",
    announcementText:
      'PAN INDIA PREPAID DELIVERY · WTP MALL JAIPUR SHOP S14 · NEW WINTER DROP · FREE INSURED SHIPPING ABOVE ₹1,499',
    address: 'Shop No. S14, Dubai Bazar, WTP Mall (World Trade Park), Malviya Nagar, Jaipur',
    landmark: 'WTP Mall · Dubai Bazar · Shop S14',
    city: 'Jaipur',
    hours: 'Open Daily · 11:00 AM – 9:30 PM',
    whatsappDigits: '919587457977',
    whatsappDisplay: '+91 95874 57977',
    instagramHandle: '@videshivastra',
    policyLine: 'Pan India Delivery Available · Prepaid Only (UPI / Cards)',
    policyPills: [
      'Pan India Express Delivery',
      'Prepaid Only · UPI / Cards',
      'WTP Mall Flagship, Jaipur',
    ],
    upiLabel: 'videshivastra@upi',
    paymentNote:
      'Prepaid Only (UPI / Credit & Debit Cards · No COD) · Insured Pan-India Dispatch within 24 hours',
    freeShippingThreshold: 1499,
  },
  hero: {
    eyebrow: "WINTER '26 DROP · WTP MALL, JAIPUR",
    headline: 'VIDESHI VASTRA',
    headlineHighlight: "WINTER '26 DROP",
    subheadline: 'Imported Korean & Luxury Menswear · Shop S14, Dubai Bazar, WTP Mall, Jaipur',
    image: '/images/videshi-vastra/hero-editorial.jpg',
    imageAlt: 'Videshi Vastra Winter 26 imported Korean menswear campaign',
    primaryCta: 'Shop Winter Drop',
    secondaryCta: 'Explore Reels',
    stats: [
      { value: 'M – XXL', label: 'Imported Korean & Boxy Fits' },
      { value: 'Pan India', label: 'Prepaid Express Dispatch' },
      { value: 'Shop S14', label: 'Dubai Bazar, WTP Mall Jaipur' },
    ],
  },
  categories: [
    {
      id: 'cat-suede',
      title: 'Imported Suede',
      subtitle: 'Brushed suede outerwear with satin lining',
      categoryFilter: 'Outerwear',
      itemCountLabel: '12 Pieces',
      image:
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
      featured: true,
    },
    {
      id: 'cat-korean-jackets',
      title: 'Korean Jackets',
      subtitle: 'Boxy Seoul cropped & matte leather layers',
      categoryFilter: 'Signature',
      itemCountLabel: '14 Pieces',
      image:
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'cat-sweaters',
      title: 'Korean Sweaters',
      subtitle: 'Heavyweight ribbed & oversized winter knits',
      categoryFilter: 'Knitwear',
      itemCountLabel: '16 Pieces',
      image:
        'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'cat-designer-shirts',
      title: 'Embroidered Shirts',
      subtitle: 'Imported botanical & motif evening shirts',
      categoryFilter: 'Designer Shirts',
      itemCountLabel: '18 Pieces',
      image: '/images/videshi-vastra/embroidered-luxury-shirts.jpg',
    },
    {
      id: 'cat-overcoats',
      title: 'Winter Overcoats',
      subtitle: 'Longline melton tailoring for crisp nights',
      categoryFilter: 'Tailoring',
      itemCountLabel: '08 Pieces',
      image:
        'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
    },
  ],
  catalog: {
    eyebrow: 'FEATURED ARRIVALS',
    title: 'The Imported Winter Edit',
    subtitle:
      'Small-batch imported Korean outerwear, brushed suede, and designer shirting from WTP Mall, Jaipur.',
    items: [
      {
        id: 'vv-suede-jacket',
        slug: 'premium-imported-suede-jacket',
        name: 'Premium Imported Suede Jacket',
        category: 'Outerwear',
        price: 2299,
        mrp: 2999,
        badge: 'Viral Reel Drop',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Espresso Taupe', 'Obsidian Black'],
        spec: 'Brushed Imported Suede · Satin Lined',
        fabric: '420 GSM velvet-matte brushed micro-suede with breathable Bemberg satin lining',
        fit: 'Modern Korean Regular-Boxy Fit · Structured collar & concealed snap front',
        care: 'Dry clean recommended · Brush gently with soft suede brush',
        description:
          'Our hottest viral reel drop at WTP Mall — velvet-matte imported suede engineered with clean boxy shoulders, tonal hardware, and fluid inner lining.',
        image:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=85',
        ],
      },
      {
        id: 'vv-korean-leather',
        slug: 'imported-korean-cropped-jacket',
        name: 'Imported Korean Cropped Leather Jacket',
        category: 'Signature',
        price: 2499,
        mrp: 3199,
        badge: 'WTP Bestseller',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Matte Jet Black', 'Espresso Brown'],
        spec: 'Supple Matte Leather · Cropped Boxy Cut',
        fabric: 'Heavyweight imported matte-grain leather with quilted thermal lining',
        fit: 'Cropped Seoul Boxy Silhouette · Pairs cleanly with wide-leg trousers',
        care: 'Wipe gently with damp microfiber cloth · Store on wide hanger',
        description:
          'Clean architectural Korean cropped leather jacket with subtle matte sheen, precision panelling, and storm-ribbed cuffs.',
        image:
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85',
        ],
      },
      {
        id: 'vv-korean-sweater',
        slug: 'oversized-korean-knit-sweater',
        name: "Men's Oversized Korean Knit Sweater",
        category: 'Knitwear',
        price: 1499,
        mrp: 1999,
        badge: 'Seoul Drop',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Oatmeal Ivory', 'Charcoal'],
        spec: 'Heavyweight Ribbed Knit · Dropped Shoulder',
        fabric: '7-Gauge combed cotton-merino blend heavyweight knit · Anti-pill finish',
        fit: 'Relaxed Korean Dropped-Shoulder Silhouette',
        care: 'Cold hand wash · Dry flat',
        description:
          'Heavyweight Seoul-inspired fisherman rib knit crafted for crisp winter layering solo or underneath longline overcoats.',
        image:
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85',
        ],
      },
      {
        id: 'vv-winter-overcoat',
        slug: 'premium-winter-overcoat',
        name: 'Premium Winter Longline Overcoat',
        category: 'Tailoring',
        price: 2499,
        mrp: 3299,
        badge: 'Luxury Edit',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Charcoal Slate', 'Warm Camel'],
        spec: '580 GSM Wool-Blend Melton · Longline Cut',
        fabric: 'Heavyweight Italian-style wool-blend melton with structured canvas chest',
        fit: 'Tailored Over-Layer Fit designed to sit cleanly over knitwear',
        care: 'Dry clean only · Steam vertically',
        description:
          'Architectural below-knee winter overcoat with sharp notch lapels and horn-finish buttons for commanding evening presence.',
        image:
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=85',
        ],
      },
      {
        id: 'vv-embroidered-shirt',
        slug: 'botanical-embroidered-luxury-shirt',
        name: 'Botanical Embroidered Luxury Shirt',
        category: 'Designer Shirts',
        price: 1499,
        mrp: 1999,
        badge: 'Party Edit',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Obsidian Black', 'Camel Brown', 'Forest Green'],
        spec: 'Fine Thread Embroidery · Contrast Hem',
        fabric: 'Imported silky-matte cotton-viscose drape with precision botanical embroidery',
        fit: 'Tailored Resort-Luxury Fit',
        care: 'Gentle cold wash or dry clean',
        description:
          'Imported designer button-down elevated with tonal botanical thread embroidery and crisp architectural collar.',
        image: '/images/videshi-vastra/embroidered-luxury-shirts.jpg',
        gallery: ['/images/videshi-vastra/embroidered-luxury-shirts.jpg'],
      },
      {
        id: 'vv-boxy-denim',
        slug: 'boxy-fit-denim-overshirt',
        name: 'Boxy Fit Washed Denim Overshirt',
        category: 'Shirting',
        price: 1399,
        mrp: 1899,
        badge: 'New In',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Washed Charcoal', 'Raw Indigo'],
        spec: '12oz Enzyme-Washed Denim · Boxy Cut',
        fabric: '100% Cotton 12oz enzyme-washed Japanese-style denim twill',
        fit: 'Cropped Boxy Overshirt Fit · Straight Hem',
        care: 'Cold machine wash inside-out · Line dry',
        description:
          'Structured heavyweight denim overshirt featuring clean utility chest pockets and matte tonal snap closures.',
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85',
        ],
      },
      {
        id: 'vv-abstract-shirt',
        slug: 'abstract-motif-designer-shirt',
        name: 'Abstract Motif Designer Shirt',
        category: 'Designer Shirts',
        price: 1399,
        mrp: 1799,
        badge: 'Imported Lot',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Crisp White', 'Midnight Navy', 'Burgundy'],
        spec: 'Minimalist Line Embroidery · Long Sleeve',
        fabric: 'Breathable imported high-thread-count cotton blend',
        fit: 'Clean Structured Regular Fit',
        care: 'Cold gentle wash · Steam iron',
        description:
          'Refined evening button-down with subtle abstract line-art embroidery across the shoulder and chest.',
        image: '/images/videshi-vastra/designer-motif-shirts.jpg',
        gallery: ['/images/videshi-vastra/designer-motif-shirts.jpg'],
      },
      {
        id: 'vv-korean-trackpants',
        slug: 'korean-wide-leg-trackpants',
        name: 'Korean Wide-Leg Tailored Trackpants',
        category: 'Bottoms',
        price: 1199,
        mrp: 1599,
        badge: 'Street Luxury',
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Jet Black', 'Ash Grey'],
        spec: '360 GSM Double-Knit Interlock · Pintuck Front',
        fabric: 'Heavyweight double-knit interlock with zero knee-bagging recovery',
        fit: 'Relaxed Wide-Leg Seoul Drape with crisp front pintuck seam',
        care: 'Gentle cold wash · Low iron',
        description:
          'Pintuck-front Korean wide-leg trackpants engineered to pair effortlessly with chunky sneakers, suede jackets, and boxy shirts.',
        image:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
        gallery: [
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1000&q=85',
        ],
      },
    ],
  },
  lookbook: {
    eyebrow: 'REELS & IN-STORE LOOKBOOK',
    title: 'Styled at WTP Mall',
    subtitle:
      'Swipe through real @videshivastra Instagram Reels from Dubai Bazar, WTP Mall. Tap any look to shop the exact piece.',
    slides: [
      {
        id: 'look-1',
        title: 'Premium Imported Suede',
        subtitle: 'Velvet-matte brushed suede jacket — structured boxy winter fit',
        tag: 'IG REEL · VIRAL DROP',
        viewsLabel: 'Watch Reel on @videshivastra',
        image:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
        reelUrl: 'https://www.instagram.com/videshivastra/reel/DgnAJaJS7cM/',
        productSlug: 'premium-imported-suede-jacket',
        productName: 'Premium Imported Suede Jacket',
        productPrice: 2299,
      },
      {
        id: 'look-2',
        title: 'Seoul Midnight Leather',
        subtitle: 'Cropped Korean matte leather bomber styled over heavyweight knitwear',
        tag: 'IG REEL · BESTSELLER',
        viewsLabel: 'Watch Reel on @videshivastra',
        image: '/images/videshi-vastra/hero-editorial.jpg',
        reelUrl: 'https://www.instagram.com/videshivastra/p/DgSBT4IyjIL/',
        productSlug: 'imported-korean-cropped-jacket',
        productName: 'Imported Korean Cropped Leather Jacket',
        productPrice: 2499,
      },
      {
        id: 'look-3',
        title: 'Oversized Korean Knit',
        subtitle: 'Heavyweight oatmeal ribbed sweater — relaxed Seoul dropped shoulder',
        tag: 'IG REEL · WINTER EDIT',
        viewsLabel: 'Watch Reel on @videshivastra',
        image:
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
        reelUrl: 'https://www.instagram.com/videshivastra/reel/DgkGm6lyxMK/',
        productSlug: 'oversized-korean-knit-sweater',
        productName: "Men's Oversized Korean Knit Sweater",
        productPrice: 1499,
      },
      {
        id: 'look-4',
        title: 'Longline Winter Overcoat',
        subtitle: '580 GSM melton wool-blend tailoring with sharp evening lapels',
        tag: 'IG REEL · LUXURY EDIT',
        viewsLabel: 'Watch Reel on @videshivastra',
        image:
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
        reelUrl: 'https://www.instagram.com/videshivastra/reel/Dgg3LrIyH8b/',
        productSlug: 'premium-winter-overcoat',
        productName: 'Premium Winter Longline Overcoat',
        productPrice: 2499,
      },
      {
        id: 'look-5',
        title: 'Embroidered Luxury Shirts',
        subtitle: 'Botanical & abstract motif imported shirts from our WTP Mall rack',
        tag: 'IG POST · PARTY EDIT',
        viewsLabel: 'View Post on @videshivastra',
        image: '/images/videshi-vastra/embroidered-luxury-shirts.jpg',
        reelUrl: 'https://www.instagram.com/videshivastra/p/DfWVp3fGUCQ/',
        productSlug: 'botanical-embroidered-luxury-shirt',
        productName: 'Botanical Embroidered Luxury Shirt',
        productPrice: 1499,
      },
    ],
  },
  story: {
    eyebrow: 'FLAGSHIP SHOWROOM · JAIPUR',
    headline: 'Imported Korean & Street-Luxury Menswear at WTP Mall.',
    body: [
      'Located at Shop No. S14, Dubai Bazar inside World Trade Park (WTP Mall), Videshi Vastra is Jaipur’s destination for men who want crisp Korean boxy cuts, brushed imported suede, and designer shirting you won’t find in ordinary malls.',
      'Try pieces in person at our Malviya Nagar showroom or order prepaid from anywhere in India — every order is quality-checked and dispatched insured within 24 hours.',
    ],
    highlights: [
      {
        title: 'Direct Imported Lots',
        desc: 'Small-batch Korean & international drops — never mass-market repeats.',
      },
      {
        title: 'True M – XXL Grading',
        desc: 'Tested for Indian builds with clean boxy shoulders and sharp drape.',
      },
      {
        title: 'Prepaid Priority Dispatch',
        desc: 'UPI & Card prepaid orders ship insured Pan-India within 24 hours.',
      },
    ],
    image: '/images/videshi-vastra/hero-editorial.jpg',
    secondaryImage: '/images/videshi-vastra/embroidered-luxury-shirts.jpg',
  },
  reviews: {
    eyebrow: 'VERIFIED BUYERS ACROSS INDIA',
    title: 'Worn in Jaipur, Delhi, Mumbai & Beyond',
    ratingSummary: '4.9 / 5 Rating · 5.4K+ Community on @videshivastra',
    items: [
      {
        id: 'rev-1',
        name: 'Aarav Singhania',
        city: 'Jaipur (WTP Store)',
        rating: 5,
        item: 'Imported Korean Cropped Leather Jacket (XL)',
        quote:
          'Picked this up from Shop S14 Dubai Bazar — fit and matte finish honestly beat ₹10k mall brands. Proper boxy Seoul cut.',
        verifiedLabel: 'Verified Showroom Buyer',
      },
      {
        id: 'rev-2',
        name: 'Rohan Mehta',
        city: 'South Delhi',
        rating: 5,
        item: 'Premium Imported Suede Jacket (L)',
        quote:
          'Ordered prepaid via UPI on WhatsApp. Arrived in Delhi in 3 days neatly packed. The brushed suede texture looks unreal in person.',
        verifiedLabel: 'Verified Prepaid Order',
      },
      {
        id: 'rev-3',
        name: 'Kabir Malhotra',
        city: 'Mumbai',
        rating: 5,
        item: 'Botanical Embroidered Luxury Shirt (L)',
        quote:
          'The embroidery and drape feel genuinely high-end. Wore it to a dinner in Bandra and got asked where it was from twice.',
        verifiedLabel: 'Verified Prepaid Order',
      },
      {
        id: 'rev-4',
        name: 'Devansh Pareek',
        city: 'Malviya Nagar, Jaipur',
        rating: 5,
        item: "Men's Oversized Korean Knit Sweater (M)",
        quote:
          'Heavyweight knit feel is next level. Every time I visit WTP Mall, Videshi Vastra has imported drops you cannot find anywhere else.',
        verifiedLabel: 'Verified Showroom Buyer',
      },
    ],
  },
  igCommentDm: {
    enabled: true,
    triggerLabel: 'Preview Automation',
    handle: '@videshivastra',
    reelTitle: 'Premium Imported Suede Jacket — WTP Mall Drop',
    reelViews: '5.4K+ followers · Live Reel Automation',
    sampleComment: 'Price? XL available? Delivery to Delhi?',
    featuredProductId: 'vv-suede-jacket',
    dmHeadline: 'Instant Auto-DM Sent in 2 Seconds',
    dmSubtext:
      'Every "Price?" or "PP" comment automatically receives the live price, size picker (M–XXL), and prepaid UPI / WhatsApp checkout link — zero missed sales.',
    ownerPitchNote:
      'Live preview of how Jainova converts unanswered Instagram "Price?" comments into confirmed prepaid orders automatically.',
  },
}
