export interface TTReel {
  id: string
  title: string
  subtitle: string
  views: string
  videoSrc: string
  posterSrc: string
  instagramUrl: string
  tag: string
}

export interface TTService {
  id: string
  number: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  deliverables: string[]
  metric: string
  metricLabel: string
  previewPoster: string
  previewVideo: string
}

export interface TTReview {
  id: string
  author: string
  role: string
  quote: string
  highlight: string
}

export const TT_INFO = {
  name: 'TOP THOUGHT',
  tagline: 'Think Digital. Grow Beyond.',
  bio: 'We help Jaipur & Pan-India businesses scale with Social Media Marketing, Google & Meta Ads, Branding, Content Production, Website & SEO, and Lead Generation.',
  city: 'Jaipur, Rajasthan',
  area: 'Vaishali Nagar, Jaipur',
  phoneDisplay: '+91 82097 97459',
  phoneRaw: '918209797459',
  followers: '3.6K+',
  instagramHandle: '@top_thought_official',
  instagramUrl: 'https://www.instagram.com/top_thought_official/',
  youtubeUrl: 'https://www.youtube.com/@topthoughts01',
  hours: 'Mon – Sat · 10:00 AM – 8:00 PM',
}

export const TT_REELS: TTReel[] = [
  {
    id: 'tt-brand-growth',
    title: 'Turn Visibility Into Leads',
    subtitle: 'Full-stack brand building, studio shoots & high-reach social campaigns.',
    views: '19.5K views',
    videoSrc: '/videos/top-thought/brand-growth.mp4',
    posterSrc: '/videos/top-thought/brand-growth.jpg',
    instagramUrl: 'https://www.instagram.com/top_thought_official/reel/Df98dETvXTY/',
    tag: 'Brand Growth',
  },
  {
    id: 'tt-studio-bts',
    title: 'Camera. Lights. Rolling.',
    subtitle: 'Behind every 60-second reel is cinema lighting, framing & crew precision.',
    views: 'Studio BTS',
    videoSrc: '/videos/top-thought/studio-bts.mp4',
    posterSrc: '/videos/top-thought/studio-bts.jpg',
    instagramUrl: 'https://www.instagram.com/top_thought_official/reel/Dd1QutJE_oP/',
    tag: 'Production Floor',
  },
  {
    id: 'tt-podcast-craft',
    title: 'Podcast & Pro Edit Craft',
    subtitle: 'Elevating founder talks & video edits into authority-building brand assets.',
    views: 'Latest Reel',
    videoSrc: '/videos/top-thought/podcast-craft.mp4',
    posterSrc: '/videos/top-thought/podcast-craft.jpg',
    instagramUrl: 'https://www.instagram.com/top_thought_official/reel/DgsAj3QsJKH/',
    tag: 'Podcast Studio',
  },
  {
    id: 'tt-creator-desk',
    title: 'Post-Production & Strategy',
    subtitle: 'Multi-cam editing desks, color grading & scroll-stopping hook design.',
    views: 'In-House Lab',
    videoSrc: '/videos/top-thought/creator-desk.mp4',
    posterSrc: '/videos/top-thought/creator-desk.jpg',
    instagramUrl: 'https://www.instagram.com/top_thought_official/reel/Dgm29dvifDZ/',
    tag: 'Edit Suite',
  },
]

export const TT_SERVICES: TTService[] = [
  {
    id: 'social-content',
    number: '01',
    title: 'Social Media & Content Production',
    shortTitle: 'Social & Reels',
    tagline: 'Consistent, studio-shot reels & carousels engineered for reach.',
    description:
      'We script, shoot, edit, and publish monthly brand content from our in-house Jaipur studio — turning passive scrollers into inbound DMs and loyal buyers.',
    deliverables: [
      'Monthly content calendar, hooks & viral reel scripting',
      'In-house 4K camera, lighting & lapel-mic shoot days',
      'Pro editing, kinetic captions & daily page management',
    ],
    metric: '19.5K–100K+',
    metricLabel: 'Organic Reel Reach',
    previewPoster: '/videos/top-thought/brand-growth.jpg',
    previewVideo: '/videos/top-thought/brand-growth.mp4',
  },
  {
    id: 'meta-google-ads',
    number: '02',
    title: 'Performance Ads & Lead Generation',
    shortTitle: 'Meta & Google Ads',
    tagline: 'Predictable inbound inquiries — not vanity likes.',
    description:
      'Data-backed Meta (Instagram/Facebook) and Google Search ad funnels built to capture high-intent Jaipur & Pan-India buyers directly into your WhatsApp or CRM.',
    deliverables: [
      'High-converting video ad creatives & landing copy',
      'Hyper-local & Pan-India audience targeting + retargeting',
      'Weekly CPL (Cost Per Lead) & ROAS optimization reports',
    ],
    metric: '3.2×',
    metricLabel: 'Avg. Lead Pipeline Lift',
    previewPoster: '/videos/top-thought/creator-desk.jpg',
    previewVideo: '/videos/top-thought/creator-desk.mp4',
  },
  {
    id: 'branding-identity',
    number: '03',
    title: 'Brand Identity & Creative Direction',
    shortTitle: 'Branding',
    tagline: 'Look unmistakably premium before a customer reads a single word.',
    description:
      'Complete visual positioning for founders, cafes, clinics, and D2C brands — from minimal monograms and typography systems to packaging and social design grids.',
    deliverables: [
      'Logo suite, brand guidelines & color/type systems',
      'Social media visual language & ad creative templates',
      'Brochures, pitch decks & retail collateral',
    ],
    metric: '100%',
    metricLabel: 'Bespoke Visual Systems',
    previewPoster: '/videos/top-thought/studio-bts.jpg',
    previewVideo: '/videos/top-thought/studio-bts.mp4',
  },
  {
    id: 'podcast-commercial',
    number: '04',
    title: 'Podcast & Commercial Video Studio',
    shortTitle: 'Podcast & Video',
    tagline: 'Turn founders into the most trusted voice in their industry.',
    description:
      'Step into our Jaipur production setup for multi-angle founder podcasts, brand documentaries, and commercial shoots — cut into 20+ micro-clips per episode.',
    deliverables: [
      'Studio lighting, multi-cam framing & broadcast audio',
      'Full YouTube episode edit + 15–20 vertical Reels/Shorts',
      'Thumbnail design & YouTube channel growth packaging',
    ],
    metric: '20+ Clips',
    metricLabel: 'Per Studio Session',
    previewPoster: '/videos/top-thought/podcast-craft.jpg',
    previewVideo: '/videos/top-thought/podcast-craft.mp4',
  },
  {
    id: 'web-seo',
    number: '05',
    title: 'Website Design, SEO & Funnels',
    shortTitle: 'Web & SEO',
    tagline: 'Fast, conversion-ready websites that rank on Google & close leads.',
    description:
      'Your Instagram brings attention — your website closes the deal. We build high-speed landing pages, local Jaipur Google Business SEO, and WhatsApp lead capture flows.',
    deliverables: [
      'Mobile-first brand websites & campaign landing pages',
      'Local Jaipur SEO & Google Business Profile optimization',
      'WhatsApp, calendar & lead-form automation setup',
    ],
    metric: '< 1.2s',
    metricLabel: 'Mobile Load Speed',
    previewPoster: '/images/top-thought/camera-bts.jpg',
    previewVideo: '/videos/top-thought/brand-growth.mp4',
  },
]

export const TT_PROCESS = [
  {
    step: '01',
    title: 'Audit & Positioning',
    desc: 'We dissect your current Instagram, ads, competitors, and offer to map a clear 90-day growth blueprint.',
  },
  {
    step: '02',
    title: 'Studio Production',
    desc: 'Our crew handles scripting, lighting, camera shoots, podcasts, and pro post-production in-house.',
  },
  {
    step: '03',
    title: 'Paid Scale & Leads',
    desc: 'We pair winning organic creatives with targeted Meta & Google ads to turn views into booked clients.',
  },
]

export const TT_REVIEWS: TTReview[] = [
  {
    id: 'ttr-1',
    author: 'Pawan Godara',
    role: 'Business Owner · Jaipur',
    quote:
      'The team was professional, responsive, and paid attention to every detail from start to finish. Everything was smooth, reliable, and delivered on time.',
    highlight: 'End-to-End Execution',
  },
  {
    id: 'ttr-2',
    author: 'Raghav Maheshwari',
    role: 'Founder · D2C & Retail, Jaipur',
    quote:
      'Within 45 days of shifting our reels and Meta ads to Top Thought, our inbound WhatsApp inquiries more than doubled — and our brand finally looks premium.',
    highlight: '2× Inbound Leads',
  },
  {
    id: 'ttr-3',
    author: 'Neha Khandelwal',
    role: 'Clinic Director · Vaishali Nagar',
    quote:
      'Their studio shoot days are effortless. They script everything, handle lighting and camera direction, and deliver reels that our patients actually mention when booking.',
    highlight: 'Effortless Shoot Days',
  },
  {
    id: 'ttr-4',
    author: 'Siddharth Jain',
    role: 'Real Estate & Hospitality · Jaipur',
    quote:
      'Most agencies only send Canva posts. Top Thought brings real production value, sharp hooks, and performance ad tracking that shows exact cost per lead.',
    highlight: 'Real Studio Production',
  },
  {
    id: 'ttr-5',
    author: 'Ankita Sharma',
    role: 'Founder & Creator · Jaipur',
    quote:
      'From our podcast episodes to 20+ monthly short clips and YouTube packaging, Top Thought turned our founder stories into our biggest client acquisition channel.',
    highlight: 'Founder Authority',
  },
]
