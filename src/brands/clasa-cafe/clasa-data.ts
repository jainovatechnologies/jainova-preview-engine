export interface ClasaStoryChapter {
  id: 'morning' | 'golden' | 'evening'
  time: string
  period: string
  title: string
  subtitle: string
  description: string
  heroImage: string
  detailImage: string
  detailCaption: string
  accent: string
  highlights: string[]
}

export interface ClasaMenuItem {
  id: string
  name: string
  price: number
  category: 'signatures' | 'pasta' | 'coffee-chai' | 'iced-shakes' | 'bites'
  description: string
  tag?: string
  isBestseller?: boolean
}

export interface ClasaReview {
  id: string
  author: string
  badge: string
  rating: number
  quote: string
  highlight: string
}

export const CLASA_INFO = {
  name: 'Clasa Cafe',
  tagline: 'Coffee, chai, and good vibes.',
  phoneDisplay: '+91 85599 76166',
  phoneRaw: '918559976166',
  hours: '10:00 AM – 11:00 PM',
  hoursShort: 'Open Daily · 10 AM – 11 PM',
  rating: '4.6',
  reviewCount: 91,
  zomatoRating: '4.4',
  priceForTwo: '₹400 for two',
  addressShort: 'Plot 742, Ajmer Rd, Nirman Nagar, Jaipur',
  addressFull: 'Plot No. 742, Ajmer Rd, Rani Sati Nagar, Nirman Nagar, Brijlalpura, Jaipur, Rajasthan 302019',
  instagramHandle: '@clasa_cafe',
  instagramUrl: 'https://www.instagram.com/clasa_cafe/',
  mapsUrl: 'https://www.google.com/maps/place/Clasa+cafe/@26.8852915,75.7422272,17z/',
  zomatoUrl: 'https://www.zomato.com/jaipur/clasa-cafe-dcm',
}

export const CLASA_STORY_CHAPTERS: ClasaStoryChapter[] = [
  {
    id: 'morning',
    time: '10:00 AM',
    period: 'Chapter 01 · Morning Light',
    title: 'Sunlit canopy & first pours.',
    subtitle: 'Clasa now opens at 10 AM for Jaipur’s quietest coffee mornings.',
    description:
      'Step onto crisp white gravel under our ivory scalloped drapes. Freshly dialed espresso, velvety rosette cappuccinos, and unhurried tables built for laptops, books, and slow starts.',
    heroImage: '/images/clasa/canopy-day.jpg',
    detailImage: '/images/clasa/latte-art.jpg',
    detailCaption: 'Fresh Rosette Cappuccino · ₹149',
    accent: '#D4A45A',
    highlights: ['Open from 10 AM', 'Freshly Brewed Espresso', 'Sunlit Canopy Seating'],
  },
  {
    id: 'golden',
    time: '05:00 PM',
    period: 'Chapter 02 · Golden Hour',
    title: 'Masala chai, pasta & long catch-ups.',
    subtitle: 'Where Ajmer Road slows down as the afternoon turns warm.',
    description:
      'From ₹30 cutting Masala Chai and Grilled Maska Buns to creamy Pink Sauce Penne and our cult-favourite Lemon Coriander Rice Bowls — everything is cooked fresh to order.',
    heroImage: '/images/clasa/dusk-courtyard.jpg',
    detailImage: '/images/clasa/pink-pasta.jpg',
    detailCaption: 'Pink Sauce Penne & Masala Chai',
    accent: '#E09F5A',
    highlights: ['₹30 Masala Chai', 'Lemon Coriander Rice Bowls', 'Freshly Tossed Pastas'],
  },
  {
    id: 'evening',
    time: '08:00 PM',
    period: 'Chapter 03 · After Dusk',
    title: 'Under the Edison fairy lights.',
    subtitle: 'Nirman Nagar’s coziest open-air courtyard comes alive.',
    description:
      'Warm bulbs glow against lush bamboo palms and matte-black steel. Bring your crew for Kurkure Momos, Nutella Frappes, acoustic open-mic evenings, and late-night conversations until 11 PM.',
    heroImage: '/images/clasa/night-patio.jpg',
    detailImage: '/images/clasa/night-sign.jpg',
    detailCaption: 'Fairy-Lit Courtyard · Until 11 PM',
    accent: '#F0C37A',
    highlights: ['Warm Fairy-Light Patio', 'Open Mics & Community Nights', 'Open till 11:00 PM'],
  },
]

export const CLASA_MENU_CATEGORIES = [
  {
    id: 'signatures' as const,
    label: 'Bowls & Signatures',
    image: '/images/clasa/pink-pasta.jpg',
    caption: 'Freshly prepared signature bowls & crowd favourites',
  },
  {
    id: 'pasta' as const,
    label: 'Artisanal Pastas',
    image: '/images/clasa/aglio-olio.jpg',
    caption: 'Aglio-e-Olio Spaghetti & creamy penne tossed to order',
  },
  {
    id: 'coffee-chai' as const,
    label: 'Coffee & Chai',
    image: '/images/clasa/latte-art.jpg',
    caption: 'Dialed espresso pours, hazelnut brews & ₹30 masala chai',
  },
  {
    id: 'iced-shakes' as const,
    label: 'Iced & Shakes',
    image: '/images/clasa/canopy-zomato.jpg',
    caption: 'Cranberry espresso, thick frappes & signature Blueberry Shake',
  },
  {
    id: 'bites' as const,
    label: 'Pizzas & Bites',
    image: '/images/clasa/kurkure-momos.jpg',
    caption: 'Crunchy Kurkure Momos, wood-style pizzas & grilled sandwiches',
  },
]

export const CLASA_MENU_ITEMS: ClasaMenuItem[] = [
  // Signatures & Bowls
  {
    id: 'lemon-rice-mushroom',
    name: 'Lemon Coriander Rice with Creamy Mushroom',
    price: 329,
    category: 'signatures',
    description: 'Fragrant zesty coriander rice paired with velvety garlic-herb mushroom gravy & fresh creamy salad.',
    tag: 'Most Loved',
    isBestseller: true,
  },
  {
    id: 'lemon-rice-paneer',
    name: 'Lemon Coriander Rice with Creamy Paneer',
    price: 289,
    category: 'signatures',
    description: 'Our signature herbed lemon rice bowl served warm with rich creamy paneer & house salad.',
    tag: 'Signature',
    isBestseller: true,
  },
  {
    id: 'fried-rice-chilli-paneer',
    name: 'Wok Fried Rice with Chilli Paneer',
    price: 259,
    category: 'signatures',
    description: 'Smoky street-style wok tossed rice served alongside crispy pepper-glazed chilli paneer.',
  },
  {
    id: 'schezwan-rice',
    name: 'House Schezwan Rice Bowl',
    price: 239,
    category: 'signatures',
    description: 'Fiery house-made schezwan wok rice loaded with crisp seasonal veggies.',
  },

  // Pastas
  {
    id: 'white-sauce-pasta',
    name: 'Creamy White Sauce Penne',
    price: 249,
    category: 'pasta',
    description: 'Silky parmesan-garlic béchamel tossed with al-dente penne, olives, broccoli & toasted garlic bread.',
    tag: 'Bestseller',
    isBestseller: true,
  },
  {
    id: 'pink-sauce-pasta',
    name: 'Clasa Pink Sauce Penne',
    price: 239,
    category: 'pasta',
    description: 'Balanced slow-simmered tomato & cream sauce finished with Italian herbs and grilled garlic toast.',
    tag: 'Fan Favourite',
    isBestseller: true,
  },
  {
    id: 'aglio-olio',
    name: 'Spaghetti Aglio-e-Olio',
    price: 219,
    category: 'pasta',
    description: 'Extra-virgin olive oil, golden toasted garlic, chilli flakes, black olives, broccoli & crisp toast.',
  },
  {
    id: 'red-sauce-pasta',
    name: 'Arrabbiata Red Sauce Penne',
    price: 239,
    category: 'pasta',
    description: 'Tangy roasted-tomato herb sauce with subtle chilli warmth and fresh basil.',
  },

  // Coffee & Chai
  {
    id: 'cappuccino',
    name: 'Classic Rosette Cappuccino',
    price: 149,
    category: 'coffee-chai',
    description: 'Double-shot espresso topped with micro-foamed milk — poured fresh from 10 AM.',
    tag: '10 AM Pour',
    isBestseller: true,
  },
  {
    id: 'hazelnut-cappuccino',
    name: 'Roasted Hazelnut Cappuccino',
    price: 210,
    category: 'coffee-chai',
    description: 'Nutty roasted hazelnut notes folded into our signature smooth espresso.',
  },
  {
    id: 'cafe-latte',
    name: 'Velvet Cafe Latte',
    price: 169,
    category: 'coffee-chai',
    description: 'Balanced espresso with silky steamed milk for long, unhurried courtyard sessions.',
  },
  {
    id: 'masala-chai',
    name: 'Clasa Masala Chai + Grilled Maska Bun',
    price: 109,
    category: 'coffee-chai',
    description: 'Our iconic ₹30 spiced cutting chai paired with warm butter-toasted Grilled Maska Bun (₹79).',
    tag: 'Chai ₹30 Solo',
    isBestseller: true,
  },
  {
    id: 'hot-nutella',
    name: 'Hot Nutella Cocoa',
    price: 229,
    category: 'coffee-chai',
    description: 'Thick, indulgent melted Nutella whisked into velvety steamed milk for Jaipur winter evenings.',
  },

  // Iced & Shakes
  {
    id: 'cranberry-espresso',
    name: 'Cranberry Espresso',
    price: 229,
    category: 'iced-shakes',
    description: 'Bright tart cranberry layered under chilled espresso over crystal ice — crisp & refreshing.',
    tag: 'Signature',
    isBestseller: true,
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic',
    price: 249,
    category: 'iced-shakes',
    description: 'Sparkling botanical tonic crowned with freshly pulled espresso and citrus zest.',
  },
  {
    id: 'blueberry-shake',
    name: 'Blueberry Thick Shake',
    price: 169,
    category: 'iced-shakes',
    description: 'Creamy, berry-rich thick shake consistently praised in our Google reviews.',
    tag: 'Review Hit',
    isBestseller: true,
  },
  {
    id: 'nutella-frappe',
    name: 'Nutella Cold Frappe',
    price: 289,
    category: 'iced-shakes',
    description: 'Cold-blended espresso frappe swirled generously with real Nutella.',
  },

  // Pizzas & Bites
  {
    id: 'clasa-special-pizza',
    name: 'Clasa Special Pizza',
    price: 419,
    category: 'bites',
    description: 'Loaded house-signature crust with spiced paneer, peppers, olives & bubbling mozzarella.',
    tag: 'Shareable',
    isBestseller: true,
  },
  {
    id: 'kurkure-momos',
    name: 'Crispy Kurkure Momos',
    price: 239,
    category: 'bites',
    description: 'Golden-crunch dumplings served piping hot with fiery red chutney and creamy dip.',
    tag: 'Evening Hit',
    isBestseller: true,
  },
  {
    id: 'double-layer-sandwich',
    name: 'Grilled Double Layer Sandwich',
    price: 229,
    category: 'bites',
    description: 'Hearty triple-decker grilled crisp with spiced veggies, melted cheese & house dips.',
  },
  {
    id: 'cheese-garlic-bread',
    name: 'Pull-Apart Cheese Garlic Bread',
    price: 219,
    category: 'bites',
    description: 'Herb-butter toasted loaf baked with molten mozzarella — built for coffee tables.',
  },
]

export const CLASA_GALLERY = [
  {
    src: '/images/clasa/facade-lit.jpg',
    caption: 'Matte-black container facade & glowing CLASA sign',
    span: 'md:col-span-7',
  },
  {
    src: '/images/clasa/canopy-zomato.jpg',
    caption: 'Ivory scalloped canopy & sunlit courtyard',
    span: 'md:col-span-5',
  },
  {
    src: '/images/clasa/night-patio.jpg',
    caption: 'Warm Edison fairy lights after sunset',
    span: 'md:col-span-5',
  },
  {
    src: '/images/clasa/entrance.jpg',
    caption: 'Plot 742, Ajmer Rd · Nirman Nagar entrance',
    span: 'md:col-span-7',
  },
]

export interface ClasaReel {
  id: string
  title: string
  subtitle: string
  views: string
  videoSrc: string
  posterSrc: string
  instagramUrl: string
  tag: string
}

export const CLASA_REELS: ClasaReel[] = [
  {
    id: 'reel-barista',
    title: 'Your Coffee Is Ready',
    subtitle: 'Fresh espresso shots & micro-foam poured live at our red bar.',
    views: '22.5K views',
    videoSrc: '/videos/clasa/barista-coffee.mp4',
    posterSrc: '/videos/clasa/barista-coffee.jpg',
    instagramUrl: 'https://www.instagram.com/clasa_cafe/reel/DV6C3Ypip6N/',
    tag: 'Most Watched',
  },
  {
    id: 'reel-espresso-bar',
    title: 'Inside the Espresso Bar',
    subtitle: 'Stone-textured counter, dialed beans & signature Clasa cups.',
    views: '4.1K views',
    videoSrc: '/videos/clasa/espresso-bar.mp4',
    posterSrc: '/videos/clasa/espresso-bar.jpg',
    instagramUrl: 'https://www.instagram.com/clasa_cafe/reel/DS4hmnkj59H/',
    tag: 'Crafted Daily',
  },
  {
    id: 'reel-late-night',
    title: 'The City Sleeps, Clasa Listens',
    subtitle: 'Draped white canopies and quiet late-night courtyard calm.',
    views: '2.0K views',
    videoSrc: '/videos/clasa/late-night-courtyard.mp4',
    posterSrc: '/videos/clasa/late-night-courtyard.jpg',
    instagramUrl: 'https://www.instagram.com/clasa_cafe/reel/DV1HcwtEyfg/',
    tag: 'After Dusk',
  },
  {
    id: 'reel-canopy-evening',
    title: 'Under Warm Edison Lights',
    subtitle: 'Evening catch-ups over coffee & pasta under our draped canopy.',
    views: '1.0K views',
    videoSrc: '/videos/clasa/canopy-evening.mp4',
    posterSrc: '/videos/clasa/canopy-evening.jpg',
    instagramUrl: 'https://www.instagram.com/clasa_cafe/reel/Db_V2F2TUUf/',
    tag: 'Courtyard Vibe',
  },
]

export const CLASA_REVIEWS: ClasaReview[] = [
  {
    id: 'r1',
    author: 'Niara Korani',
    badge: 'Google Review · 5★',
    rating: 5,
    quote:
      'Clasa Cafe is such a beautiful spot! The ambience is absolutely aesthetic, with stylish interiors, cozy vibes, and the perfect setting for clicking pictures and catching up with friends.',
    highlight: 'Aesthetic Courtyard',
  },
  {
    id: 'r2',
    author: 'JSR Vlogs',
    badge: 'Google Review · 5★',
    rating: 5,
    quote:
      'Absolutely loved my experience at Clasa Cafe. The ambience is beautiful, the food and coffee were excellent, and the staff was extremely welcoming and attentive.',
    highlight: 'Food & Hospitality',
  },
  {
    id: 'r3',
    author: 'Janvi Sinha',
    badge: 'Local Guide · Google',
    rating: 5,
    quote:
      'Clasa Cafe is simply amazing! The food was a delightful treat for my taste buds, and the service was so good I felt like royalty. The atmosphere was incredibly charming and cozy.',
    highlight: 'Charming & Cozy',
  },
  {
    id: 'r4',
    author: 'Nitin Bari',
    badge: 'Google Review · 5★',
    rating: 5,
    quote:
      'They serve the best coffee in Jaipur, great staff and genuinely warm service. Easily my favourite evening spot in Nirman Nagar.',
    highlight: 'Best Coffee in Jaipur',
  },
  {
    id: 'r5',
    author: 'Rohit Singh',
    badge: 'Google Review · 5★',
    rating: 5,
    quote:
      'Good food, nice coffee, soothing environment. Whether you come for pasta, lemon rice bowl, or just chai under the lights, it never misses.',
    highlight: 'Soothing Vibe',
  },
  {
    id: 'r6',
    author: 'Himani M',
    badge: 'Google Review · 5★',
    rating: 5,
    quote:
      'It is a great place to spend some quality time with friends and family. Relaxed seating, warm lights, and thoughtfully presented plates.',
    highlight: 'Friends & Family',
  },
]
