export interface PehnavaProduct {
  id: string
  name: string
  category: 'women-juttis' | 'bridal-mules' | 'men-kids' | 'jewellery'
  categoryLabel: string
  price: number
  mrp?: number
  image: string
  badge?: string
  craft: string
  sizes: string[]
  description: string
}

export interface PehnavaReel {
  id: string
  title: string
  subtitle: string
  tag: string
  videoSrc: string
  posterSrc: string
  instagramUrl: string
  linkedProductId: string
}

export interface PehnavaStore {
  id: string
  number: string
  name: string
  area: string
  address: string
  hours: string
  highlight: string
  image: string
  mapsUrl: string
}

export interface PehnavaReview {
  id: string
  author: string
  source: string
  quote: string
  highlight: string
}

export const PEHNAVA_INFO = {
  name: 'Pehnava',
  hindiName: 'पहनावा',
  subName: 'Pure Ethnicity',
  tagline: 'Handcrafted Jaipur Juttis, Mojris & Timeless Bangles.',
  phoneDisplay: '+91 98297 30092',
  phoneRaw: '919829730092',
  hours: 'Open Daily · 9:30 AM – 10:30 PM',
  flagshipAddress: 'Shop No. 168, Opp. Bank of Baroda, Johri Bazar, Jaipur 302003',
  instagramHandle: '@pehnava_pure_ethnicity',
  instagramUrl: 'https://www.instagram.com/pehnava_pure_ethnicity/',
  mapsFlagshipUrl: 'https://www.google.com/maps/search/?api=1&query=Pehnava+Pure+Ethnicity+Shop+168+Johri+Bazar+Jaipur',
  freeShippingAbove: 1499,
}

export const PEHNAVA_CATEGORIES = [
  { id: 'all' as const, label: 'All Collections' },
  { id: 'women-juttis' as const, label: "Women's Juttis" },
  { id: 'bridal-mules' as const, label: 'Bridal Mules & Flats' },
  { id: 'men-kids' as const, label: "Men's & Kids' Mojris" },
  { id: 'jewellery' as const, label: 'Bangles & Jewellery' },
]

export const PEHNAVA_PRODUCTS: PehnavaProduct[] = [
  {
    id: 'ivory-pearl-mules',
    name: 'Noor Ivory Pearl & Mirror Slip-On Mules',
    category: 'bridal-mules',
    categoryLabel: 'Bridal Mules & Flats',
    price: 1699,
    mrp: 2199,
    image: '/images/pehnava/pearl-mules.jpg',
    badge: 'Bridal Bestseller',
    craft: 'Hand-sewn Pearl & Sheesha Work · Cushioned Sole',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    description: 'Double-cushioned ivory festive mules embellished with delicate hand-stitched pearls and mirror work.',
  },
  {
    id: 'rani-dabka-jutti',
    name: 'Maharani Velvet Dabka & Zari Jutti',
    category: 'women-juttis',
    categoryLabel: "Women's Juttis",
    price: 1499,
    mrp: 1899,
    image: '/images/pehnava/bridal-juttis.jpg',
    badge: 'Wedding Edit',
    craft: 'Rajasthani Zardozi & Dabka on Plush Velvet',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    description: 'Rich jewel-toned velvet juttis crafted by Jaipur artisans with intricate gold zari and dabka motifs.',
  },
  {
    id: 'festive-ghungroo-flat',
    name: 'Chandni Festive Tassel & Bead Mules',
    category: 'bridal-mules',
    categoryLabel: 'Bridal Mules & Flats',
    price: 1549,
    mrp: 1999,
    image: '/images/pehnava/tassel-mules.jpg',
    badge: 'Sangeet Ready',
    craft: 'Artisanal Beadwork · All-Day Comfort Footbed',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    description: 'Effortless open-back ethnic mules built for dancing through mehendi, haldi, and wedding nights.',
  },
  {
    id: 'jaipur-kundan-earrings',
    name: 'Johari Heritage Jhumka & Kundan Drops',
    category: 'jewellery',
    categoryLabel: 'Bangles & Jewellery',
    price: 799,
    mrp: 1099,
    image: '/images/pehnava/earrings-wall.jpg',
    badge: 'Everyday & Festive',
    craft: 'Antique Gold-Toned Polish · Featherlight',
    sizes: ['Free Size'],
    description: 'Statement Rajasthani jhumkas and kundan stone drops curated for both daily kurtis and festive lehengas.',
  },
  {
    id: 'royal-stack-bangles',
    name: 'Repeats Antique Kada & Lac Bangle Stack',
    category: 'jewellery',
    categoryLabel: 'Bangles & Jewellery',
    price: 899,
    mrp: 1199,
    image: '/videos/pehnava/bangle-stacks.jpg',
    badge: 'Viral Reel Stack',
    craft: 'Handcrafted Jaipur Lac & Textured Brass',
    sizes: ['2.4', '2.6', '2.8'],
    description: 'Curated mix-and-match wrist stack featuring antique brass kadas and traditional Jaipur lac bangles.',
  },
  {
    id: 'resham-everyday-jutti',
    name: 'Gulab Floral Resham Everyday Jutti',
    category: 'women-juttis',
    categoryLabel: "Women's Juttis",
    price: 1199,
    mrp: 1499,
    image: '/images/pehnava/festive-detail.jpg',
    badge: 'Daily Comfort',
    craft: 'Soft Resham Threadwork · Zero Bite Heel',
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    description: 'Lightweight pastel resham embroidered juttis engineered for college, work, and effortless ethnic styling.',
  },
  {
    id: 'rajwada-mens-mojri',
    name: 'Rajwada Handcrafted Men’s Classic Mojri',
    category: 'men-kids',
    categoryLabel: "Men's & Kids' Mojris",
    price: 1599,
    mrp: 1999,
    image: '/images/pehnava/store-bag.jpg',
    badge: 'Men’s Collection',
    craft: 'Pure Artisan Stitching · Soft Leather-Feel Lining',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    description: 'Timeless Jaipur sherwani & kurta mojris crafted for grooms, groomsmen, and festive family celebrations.',
  },
  {
    id: 'chota-nawab-kids-jutti',
    name: 'Little Heritage Kids’ Embroidered Jutti',
    category: 'men-kids',
    categoryLabel: "Men's & Kids' Mojris",
    price: 849,
    mrp: 1099,
    image: '/images/pehnava/johari-store.jpg',
    badge: 'Kids Festive',
    craft: 'Extra-Soft Cushioning · Easy Slip-On Fit',
    sizes: ['Kids 1', 'Kids 2', 'Kids 3', 'Kids 4', 'Kids 5'],
    description: 'Ultra-soft handcrafted festive juttis for little feet — zero pinching, built for wedding celebrations.',
  },
]

export const PEHNAVA_REELS: PehnavaReel[] = [
  {
    id: 'pr-jutti-wall',
    title: 'Handcrafted Jutti Wall',
    subtitle: 'Ivory resham, navy velvet dabka, silver zari & bridal pearls.',
    tag: 'Footwear Craft',
    videoSrc: '/videos/pehnava/jutti-wall.mp4',
    posterSrc: '/videos/pehnava/jutti-wall.jpg',
    instagramUrl: 'https://www.instagram.com/pehnava_pure_ethnicity/reel/DgmfsGJsSg1/',
    linkedProductId: 'rani-dabka-jutti',
  },
  {
    id: 'pr-bangle-stacks',
    title: 'Stacks You Wear on Repeat',
    subtitle: 'Antique brass kadas paired with handcrafted Jaipur lac bangles.',
    tag: 'Jewellery Edit',
    videoSrc: '/videos/pehnava/bangle-stacks.mp4',
    posterSrc: '/videos/pehnava/bangle-stacks.jpg',
    instagramUrl: 'https://www.instagram.com/pehnava_pure_ethnicity/reel/Dge4uPvsGK0/',
    linkedProductId: 'royal-stack-bangles',
  },
  {
    id: 'pr-tripoliya',
    title: 'Hidden in Tripoliya Bazar',
    subtitle: 'Inside Shop No. 195 — hundreds of handcrafted mojris & juttis.',
    tag: 'Tripoliya Store',
    videoSrc: '/videos/pehnava/tripoliya-store.mp4',
    posterSrc: '/videos/pehnava/tripoliya-store.jpg',
    instagramUrl: 'https://www.instagram.com/pehnava_pure_ethnicity/reel/Dgbviu3ooQy/',
    linkedProductId: 'ivory-pearl-mules',
  },
  {
    id: 'pr-johari',
    title: 'Johari Bazar Flagship #168',
    subtitle: 'Our bustling heritage flagship opposite Bank of Baroda, Jaipur.',
    tag: 'Flagship Store',
    videoSrc: '/videos/pehnava/johari-flagship.mp4',
    posterSrc: '/videos/pehnava/johari-flagship.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DgrPEm8MZ12/',
    linkedProductId: 'rajwada-mens-mojri',
  },
]

export const PEHNAVA_STORES: PehnavaStore[] = [
  {
    id: 'johari',
    number: '01',
    name: 'Johari Bazar Flagship',
    area: 'Shop No. 168 · Heritage Heart',
    address: 'Shop No. 168, Opp. Bank of Baroda (Opp. Aari Tari), Johri Bazar, Jaipur 302003',
    hours: 'Open Daily · 9:30 AM – 10:30 PM',
    highlight: 'Complete Women’s, Men’s, Kids’ Footwear & Full Bangle Wall',
    image: '/images/pehnava/johari-store.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pehnava+Pure+Ethnicity+Shop+168+Johri+Bazar+Jaipur',
  },
  {
    id: 'tripoliya',
    number: '02',
    name: 'Tripoliya Bazar Boutique',
    area: 'Shop No. 195 · Old City',
    address: 'Shop No. 195, Tripoliya Bazar, Pink City, Jaipur',
    hours: 'Open Daily · 10:00 AM – 9:30 PM',
    highlight: 'Bridal Juttis, Mojris & Curated Ethnic Gift Packs',
    image: '/videos/pehnava/tripoliya-store.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pehnava+Pure+Ethnicity+Shop+195+Tripoliya+Bazar+Jaipur',
  },
  {
    id: 'pacific-mall',
    number: '03',
    name: 'Pacific Mall Kiosk',
    area: 'Kiosk No. 33 · Opp. Shoppers Stop',
    address: 'Kiosk No. 33, Pacific Mall, Opposite Shoppers Stop, Jaipur',
    hours: 'Open Daily · 11:00 AM – 10:00 PM',
    highlight: 'Quick Mall Pickups, Everyday Juttis & Bangle Stacks',
    image: '/images/pehnava/store-bag.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pehnava+Pure+Ethnicity+Pacific+Mall+Jaipur',
  },
  {
    id: 'city-bazar',
    number: '04',
    name: 'Badi Chaupad / City Bazar',
    area: 'Newest Boutique · Pink City',
    address: 'Badi Chaupad, City Bazar, Jaipur, Rajasthan',
    hours: 'Open Daily · 10:00 AM – 10:00 PM',
    highlight: 'Our Newest Architectural Boutique — Footwear & Jewellery Lounge',
    image: '/images/pehnava/city-boutique.jpg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pehnava+Pure+Ethnicity+Badi+Chaupad+Jaipur',
  },
]

export const PEHNAVA_REVIEWS: PehnavaReview[] = [
  {
    id: 'rev-1',
    author: 'Zaid Shamsi',
    source: 'Google Review · 5★',
    quote:
      'Store ka collection bohot hi classy aur trendy hai — quality top-notch hai aur prices bhi reasonable. Staff bohot polite hai, shopping ka experience bohot smooth tha. Definitely recommend karta hoon!',
    highlight: 'Classy Collection',
  },
  {
    id: 'rev-2',
    author: 'Vicky',
    source: 'Google Review · 5★',
    quote:
      'Love my purchase from Pehnava, favourite place for shopping in Johari Bazar and genuinely high quality craftsmanship.',
    highlight: 'Favourite Jaipur Spot',
  },
  {
    id: 'rev-3',
    author: 'Meera Rathore',
    source: 'Bridal Shopper · Jaipur',
    quote:
      'Picked up my ivory pearl mules and three bangle stacks from Shop 168 for my sister’s sangeet — danced for 6 hours straight without a single shoe bite!',
    highlight: 'Zero Shoe Bite',
  },
  {
    id: 'rev-4',
    author: 'Riya Agarwal',
    source: 'Instagram Customer · Delhi',
    quote:
      'Ordered two pairs of velvet dabka juttis online via WhatsApp and received them in 3 days packed beautifully in Pehnava’s signature box.',
    highlight: 'Pan-India Delivery',
  },
  {
    id: 'rev-5',
    author: 'Karan Singhania',
    source: 'Pacific Mall Visitor · Jaipur',
    quote:
      'Found matching handcrafted mojris for myself and my son in one visit. Clean finish, comfortable sole, and authentic Jaipur craft.',
    highlight: 'Men & Kids Mojris',
  },
]
