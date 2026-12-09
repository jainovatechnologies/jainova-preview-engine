export interface AvidayProgram {
  id: string
  number: string
  title: string
  shortTitle: string
  duration: string
  level: string
  tagline: string
  description: string
  tools: { code: string; name: string; color: string }[]
  outcomes: string[]
  image: string
}

export interface AvidayReview {
  id: string
  author: string
  badge: string
  quote: string
  highlight: string
}

export const AVIDAY_INFO = {
  name: 'Aviday Institute',
  fullName: 'Aviday Institute of Multimedia & Animation',
  tagline: 'Creativity Se Career Tak.',
  subTagline: 'Learn. Create. Transform.',
  mentorName: 'Kshitij Pandey',
  sisterAgency: 'Top Thought',
  phoneDisplay: '+91 98877 66658',
  phoneRaw: '919887766658',
  agencyWhatsapp: '+91 82097 97459',
  hours: 'Mon – Sat · 9:00 AM – 9:00 PM',
  addressShort: 'E-200, Amrapali Circle, Vaishali Nagar, Jaipur',
  addressFull: 'E-200, Behind Gupta Store, Amrapali Circle, Gautam Marg, Nemi Nagar, Vaishali Nagar, Jaipur, Rajasthan 302021',
  rating: '4.3',
  reviewCount: 9,
  instagramHandle: '@top_thought_official',
  instagramUrl: 'https://www.instagram.com/top_thought_official/',
  youtubeUrl: 'https://www.youtube.com/@topthoughts01',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aviday+Institute+of+Multimedia+Animation+Vaishali+Nagar+Jaipur',
}

export const AVIDAY_PROGRAMS: AvidayProgram[] = [
  {
    id: 'video-editing',
    number: '01',
    title: 'Video Editing Pro',
    shortTitle: 'Video Editing',
    duration: '3 Months · Practical',
    level: 'Beginner to Pro',
    tagline: 'Cut reels, YouTube films, commercial ads & high-retention stories.',
    description:
      'Master narrative pacing, multi-cam timelines, sound design, and cinematic color grading on real client footage — from short-form Instagram Reels to full commercial edits.',
    tools: [
      { code: 'Pr', name: 'Premiere Pro', color: '#9999FF' },
      { code: 'Ae', name: 'After Effects', color: '#C084FC' },
      { code: 'Cg', name: 'Color Grading', color: '#F97316' },
      { code: 'AI', name: 'AI Edit Tools', color: '#10B981' },
    ],
    outcomes: [
      'Edit 15+ portfolio-ready reels, brand ads & YouTube stories',
      'Hands-on sound design, LUTs & cinematic color workflows',
      'Freelance pricing, client pitching & agency portfolio review',
    ],
    image: '/images/aviday/lab-wide.jpg',
  },
  {
    id: 'vfx-motion',
    number: '02',
    title: 'VFX & Motion Graphics',
    shortTitle: 'VFX & Motion',
    duration: '4 Months · Studio Track',
    level: 'Intermediate / Pro',
    tagline: 'Visual effects, compositing, kinetic titles & scroll-stopping motion.',
    description:
      'Go behind the scenes of commercial VFX — green-screen keying, motion tracking, rotoscoping, 3D camera projection, and dynamic brand motion systems.',
    tools: [
      { code: 'Ae', name: 'After Effects', color: '#C084FC' },
      { code: 'Fx', name: 'VFX Compositing', color: '#E11D48' },
      { code: '3D', name: 'Motion Design', color: '#2563EB' },
      { code: 'AI', name: 'AI VFX Assist', color: '#10B981' },
    ],
    outcomes: [
      'Green-screen compositing, match-moving & clean-plate removal',
      'Kinetic typography & commercial title sequences',
      'Build a studio-grade VFX breakdown showreel',
    ],
    image: '/images/aviday/camera-bts.jpg',
  },
  {
    id: 'graphic-design',
    number: '03',
    title: 'Graphic Designing & Branding',
    shortTitle: 'Graphic Design',
    duration: '3 Months · Practical',
    level: 'Beginner to Pro',
    tagline: 'Design brand identities, ad creatives, posters & social systems.',
    description:
      'Learn real typography, layout grids, visual hierarchy, photo manipulation, and brand-system craft used by modern Jaipur & national creative agencies.',
    tools: [
      { code: 'Ps', name: 'Photoshop', color: '#38BDF8' },
      { code: 'Ai', name: 'Illustrator', color: '#F97316' },
      { code: 'Br', name: 'Brand Systems', color: '#E11D48' },
      { code: 'AI', name: 'Generative AI', color: '#10B981' },
    ],
    outcomes: [
      'Complete brand identity & packaging case studies',
      'High-converting Meta & Instagram ad creative suites',
      'Print-ready & digital design handoff workflows',
    ],
    image: '/images/aviday/lab-students.jpg',
  },
  {
    id: 'filmmaking-creator',
    number: '04',
    title: 'Content Creation, Podcast & Filmmaking',
    shortTitle: 'Filmmaking & Studio',
    duration: '3 Months · Live Shoot',
    level: 'Creators & Brands',
    tagline: 'Camera, studio lighting, podcast production & creator growth.',
    description:
      'Step onto a real production floor. Learn framing, key/rim lighting setups, multi-mic podcast recording, and end-to-end shoot-to-publish direction.',
    tools: [
      { code: 'Cam', name: 'Camera & Lens', color: '#F97316' },
      { code: 'Lit', name: 'Studio Lighting', color: '#F59E0B' },
      { code: 'Mic', name: 'Podcast Audio', color: '#2563EB' },
      { code: 'Pr', name: 'Post Production', color: '#9999FF' },
    ],
    outcomes: [
      'Direct & shoot real studio reels and podcast episodes',
      'Master practical lighting & crisp dialogue audio',
      'Live behind-the-scenes exposure with Top Thought crew',
    ],
    image: '/images/aviday/camera-bts.jpg',
  },
  {
    id: 'ai-digital',
    number: '05',
    title: 'AI Creative Media & Digital Marketing',
    shortTitle: 'AI & Marketing',
    duration: '3 Months · Agency Track',
    level: 'Career & Freelance',
    tagline: 'Pair modern AI production tools with Meta ads, SEO & brand growth.',
    description:
      'Co-powered by our sister digital agency Top Thought — combine AI-accelerated video & design workflows with real social media strategy and performance marketing.',
    tools: [
      { code: 'AI', name: 'AI Video & Image', color: '#10B981' },
      { code: 'Ads', name: 'Meta & Google Ads', color: '#2563EB' },
      { code: 'SM', name: 'Social Growth', color: '#E11D48' },
      { code: 'SEO', name: 'Brand Strategy', color: '#F97316' },
    ],
    outcomes: [
      '10× faster creative output using curated AI workflows',
      'Plan & execute real local brand campaigns',
      'Direct agency internship & freelance client readiness',
    ],
    image: '/images/aviday/mentor-session.jpg',
  },
]

export const AVIDAY_GALLERY = [
  {
    src: '/images/aviday/lab-wide.jpg',
    caption: 'Hands-on Multimedia & Editing Lab · Amrapali Circle, Vaishali Nagar',
    span: 'md:col-span-7',
  },
  {
    src: '/images/aviday/mentor-session.jpg',
    caption: 'Live Career Mentorship & Studio Direction (Aviday × Top Thought)',
    span: 'md:col-span-5',
  },
  {
    src: '/images/aviday/camera-bts.jpg',
    caption: 'Camera, Studio Lighting & Practical Filmmaking Sessions',
    span: 'md:col-span-5',
  },
  {
    src: '/images/aviday/lab-students.jpg',
    caption: '1-on-1 Mentor Guidance on Real Editing & Design Projects',
    span: 'md:col-span-7',
  },
]

export const AVIDAY_REVIEWS: AvidayReview[] = [
  {
    id: 'ar-1',
    author: 'Supriya',
    badge: 'Google Review · 5★',
    quote:
      'This is truly the best place to polish your creative skills. The mentors here are incredibly supportive and provide hands-on training that makes every concept easy to grasp. The practical approach helps you build real-world confidence.',
    highlight: 'Hands-On Practical Lab',
  },
  {
    id: 'ar-2',
    author: 'Prateek Pareek',
    badge: 'Local Guide · 5★',
    quote:
      'Kshitij sir is very good in skills and teaching and he is very supportive. Always takes the time to explain every tool and workflow clearly.',
    highlight: 'Mentorship by Kshitij Sir',
  },
  {
    id: 'ar-3',
    author: 'Suman Pandey',
    badge: 'Verified Google Review',
    quote:
      'I had an amazing experience with this institute. They offer top-notch training in graphic designing and video editing. The instructors are highly skilled, the environment is supportive, and I gained so much practical knowledge.',
    highlight: 'Video Editing & Design',
  },
  {
    id: 'ar-4',
    author: 'Abhishek Sharma',
    badge: 'Student Spotlight · Jaipur',
    quote:
      'Upgraded my Video Editing, Graphic Designing & VFX skills in just 3 months with real projects and daily mentor feedback. 100% satisfied with AVIDAY Institute.',
    highlight: '3-Month Transformation',
  },
  {
    id: 'ar-5',
    author: 'Pawan Godara',
    badge: 'Verified Google Review',
    quote:
      'I had a great experience with Aviday. The team was professional, responsive, and paid attention to every detail from start to finish. Smooth, reliable, and genuinely helpful.',
    highlight: 'Professional Team',
  },
  {
    id: 'ar-6',
    author: 'Rohit Banya',
    badge: 'Google Review · 5★',
    quote:
      'Mene ye pahli baar visit kiya. Yahan par video editing aur graphic design bohot ache se sikhai jati hai aur teachers bhi kaafi supportive hain.',
    highlight: 'Great Faculty',
  },
]
