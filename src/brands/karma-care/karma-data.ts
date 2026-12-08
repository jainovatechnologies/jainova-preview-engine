export interface CarePathway {
  id: string
  tabLabel: string
  title: string
  tagline: string
  duration: string
  modeLabel: string
  description: string
  firstSessionExpect: string[]
  affirmations: string[]
}

export interface ClinicianProfile {
  id: string
  name: string
  pronouns: string
  initials: string
  accentBg: string
  role: string
  credentials: string
  experience: string
  languages: string[]
  modes: ('In-Person (Vasant Vihar)' | 'Online')[]
  filterTags: string[]
  specialties: string[]
  bio: string
  inTheRoom: string
  tint: string
}

export const CARE_PATHWAYS: CarePathway[] = [
  {
    id: 'individual',
    tabLabel: 'Individual & Queer-Affirmative',
    title: 'Individual & Queer-Affirmative Therapy',
    tagline: 'You never have to educate your therapist about who you are.',
    duration: '50-minute confidential session',
    modeLabel: 'Vasant Vihar, New Delhi & Online Pan-India',
    description:
      'Trauma-informed, intersectional psychotherapy for anxiety, depression, grief, identity exploration, gender dysphoria, neurodivergence, and everyday emotional overwhelm.',
    firstSessionExpect: [
      'A gentle, zero-pressure conversation at your own pace — share only what feels safe.',
      'Collaborative goal-setting without pathologizing your identity, body, or lived experience.',
      'Clear discussion of session rhythm, confidentiality boundaries, and sliding scale if needed.',
    ],
    affirmations: ['Queer & Trans Affirmative', 'Trauma-Informed', 'Intersectional'],
  },
  {
    id: 'couples',
    tabLabel: 'Couples & Relationships',
    title: 'Couples & Relationship Care',
    tagline: 'Inclusive space for queer, non-queer, polyamorous & kink-affirming relationships.',
    duration: '60-minute relational session',
    modeLabel: 'Vasant Vihar & Online',
    description:
      'Support for partners navigating communication breakdowns, attachment wounds, ethical non-monogamy, intimacy, chosen family dynamics, or conscious transitions.',
    firstSessionExpect: [
      'Balanced, non-judgmental space where every partner’s voice and boundaries are respected.',
      'Understanding recurring emotional patterns rather than assigning blame.',
      'Practical relational tools tailored to your relationship structure.',
    ],
    affirmations: ['Queer & Non-Queer Couples', 'Poly & Kink Affirmative', 'Sex-Positive'],
  },
  {
    id: 'psychiatry',
    tabLabel: 'Psychiatry & Medication',
    title: 'Trauma-Informed Psychiatry',
    tagline: 'Collaborative MD psychiatric care that listens before prescribing.',
    duration: '45-minute psychiatric consultation',
    modeLabel: 'Online & In-Person Consultation',
    description:
      'Comprehensive psychiatric assessments and medication management led by queer-affirmative, trauma-informed doctors working seamlessly alongside your therapist.',
    firstSessionExpect: [
      'Unrushed medical and emotional history review with full informed consent.',
      'Clear explanation of diagnosis options, medication pros/cons, and side effects.',
      'Zero coercion — medication is always your informed choice.',
    ],
    affirmations: ['MD Psychiatrist', 'Trauma-Informed', 'Queer-Affirmative'],
  },
  {
    id: 'child-play',
    tabLabel: 'Child, Adolescent & Play',
    title: 'Child, Adolescent & Play Therapy',
    tagline: 'Gentle, developmentally attuned support for young minds and caregivers.',
    duration: '50-minute session + parent check-ins',
    modeLabel: 'Vasant Vihar Sanctuary & Online',
    description:
      'RCI-registered rehabilitation counselling, expressive play therapy, neurodiversity-affirming support, special needs guidance, and compassionate parent counselling.',
    firstSessionExpect: [
      'Warm parent intake to understand your child’s strengths, sensory needs, and school/home life.',
      'Play-based, pressure-free sessions where children express emotions naturally.',
      'Actionable, shame-free parenting strategies to carry home.',
    ],
    affirmations: ['RCI-Registered', 'Play Therapy', 'Parent Counselling'],
  },
  {
    id: 'orgs',
    tabLabel: 'Supervision & Orgs',
    title: 'Therapist Supervision, Internships & Corporate Wellness',
    tagline: 'Deepening affirmative clinical practice & psychologically safe workplaces.',
    duration: 'Custom programs & 1:1 clinical supervision',
    modeLabel: 'Pan-India & Hybrid Workshops',
    description:
      'Peer-grounded clinical supervision for practicing therapists, structured mental health internships, and DEI-rooted workplace wellbeing programs trusted by leading global organizations.',
    firstSessionExpect: [
      'Reflective, ethics-first clinical supervision tailored to your caseload.',
      'Interactive, non-performative workplace workshops on burnout, inclusion, and mental safety.',
      'Direct coordination with Karma Care’s senior clinical leadership.',
    ],
    affirmations: ['Clinical Supervision', 'Internships', 'Corporate DEI & Wellbeing'],
  },
]

export const CLINICIANS: ClinicianProfile[] = [
  {
    id: 'manavi-khurana',
    name: 'Manavi Khurana',
    pronouns: 'She / Her',
    initials: 'MK',
    accentBg: '#4A2574',
    role: 'Founder & Chief Counselling Psychologist',
    credentials: 'M.A. Counselling Psychology',
    experience: '13 years experience',
    languages: ['English', 'Hindi'],
    modes: ['In-Person (Vasant Vihar)', 'Online'],
    filterTags: ['Queer & Trans Affirmative', 'Couples', 'In-Person (Vasant Vihar)', 'Online'],
    specialties: [
      'Individual Therapy',
      'Queer & Non-Queer Couples',
      'Kink & Poly Affirmative',
      'Clinical Supervision',
    ],
    bio: 'Founder of Karma Care with 13 years of relational, sex-positive, and queer-affirmative practice. Works deeply with individuals, couples of all structures, and therapists in supervision.',
    inTheRoom: 'Unhurried, direct and warm. Holds space for every relationship structure without needing it explained.',
    tint: '#E6DCF0',
  },
  {
    id: 'akhil-nair',
    name: 'Akhil Nair',
    pronouns: 'He / Him',
    initials: 'AN',
    accentBg: '#2F5D50',
    role: 'Counselling Psychologist',
    credentials: 'QACP-Certified · M.A. Psychology',
    experience: 'Queer & Trauma-Informed Specialist',
    languages: ['English', 'Hindi', 'Malayalam'],
    modes: ['In-Person (Vasant Vihar)', 'Online'],
    filterTags: ['Queer & Trans Affirmative', 'In-Person (Vasant Vihar)', 'Online'],
    specialties: [
      'QACP-Certified Affirmative Care',
      'Trauma-Informed Therapy',
      'Intersectional Feminist Lens',
      'Queer & Trans Identity',
    ],
    bio: 'QACP-certified counselling psychologist grounded in an intersectional feminist and trauma-informed framework, holding space for queer, trans, and marginalized lived experiences.',
    inTheRoom: 'Steady and thoughtful. Centres your lived experience and moves at the pace your body allows.',
    tint: '#D9E6DF',
  },
  {
    id: 'himani-bector',
    name: 'Himani Bector',
    pronouns: 'She / Her',
    initials: 'HB',
    accentBg: '#A83E26',
    role: 'RCI-Registered Rehabilitation Counselor',
    credentials: 'RCI-Registered · Child & Play Specialist',
    experience: '7 years experience',
    languages: ['English', 'Hindi'],
    modes: ['In-Person (Vasant Vihar)', 'Online'],
    filterTags: ['Child & Play', 'In-Person (Vasant Vihar)', 'Online'],
    specialties: [
      'Child & Adolescent Therapy',
      'Play Therapy',
      'Special Needs Support',
      'Parent Counselling',
    ],
    bio: 'RCI-registered rehabilitation counselor specializing in expressive play therapy, neurodivergent and special-needs care, adolescent wellbeing, and supportive parent coaching.',
    inTheRoom: 'Playful, patient and observant. Meets children where they are and brings parents along gently.',
    tint: '#F0DDD2',
  },
  {
    id: 'dr-prerna-maheshwari',
    name: 'Dr. Prerna Maheshwari',
    pronouns: 'She / Her',
    initials: 'PM',
    accentBg: '#5C3A6B',
    role: 'Consultant Psychiatrist',
    credentials: 'MBBS, MD (Psychiatry)',
    experience: '5 years experience',
    languages: ['English', 'Hindi', 'Kannada'],
    modes: ['Online', 'In-Person (Vasant Vihar)'],
    filterTags: ['Psychiatry', 'Queer & Trans Affirmative', 'Online', 'In-Person (Vasant Vihar)'],
    specialties: [
      'Trauma-Informed Psychiatry',
      'Queer-Affirmative Care',
      'Medication Consultation',
      'Mood & Anxiety Disorders',
    ],
    bio: 'MBBS, MD Psychiatrist offering warm, collaborative, trauma-informed psychiatric care in English, Hindi, and Kannada — prioritizing informed consent and holistic wellbeing.',
    inTheRoom: 'Listens before prescribing. Explains every option plainly and treats medication as your informed choice.',
    tint: '#DDE3EC',
  },
]

export const PARTNER_ORGS = [
  'Barclays',
  'Bain & Company',
  'Dove',
  '1mg',
  'Times Internet',
  'MensXP',
  'Indian Red Cross Society',
]

export const COMMUNITY_VOICES = [
  {
    id: 'cv-1',
    quote:
      'For the first time in years of trying therapy, I didn’t have to spend half my session explaining my pronouns or defending my relationship. I felt genuinely held from day one.',
    author: 'A.S. (They/Them)',
    context: 'Online Individual Therapy · Mumbai',
  },
  {
    id: 'cv-2',
    quote:
      'The Vasant Vihar space feels like exhaling. Warm, quiet, completely non-clinical — and their sliding scale made consistent weekly therapy possible when I needed it most.',
    author: 'R.K. (She/Her)',
    context: 'In-Person Therapy · New Delhi',
  },
  {
    id: 'cv-3',
    quote:
      'Dr. Prerna listened with patience and zero judgment. Having a trauma-informed psychiatrist collaborate directly with my therapist changed my entire relationship with mental health care.',
    author: 'V.M. (He/Him)',
    context: 'Psychiatry & Counselling · Bengaluru',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'How does the Sliding Scale work at Karma Care?',
    a: 'We reserve dedicated sliding-scale slots for students, queer/trans individuals, and anyone facing financial constraints. Simply toggle "Request Sliding Scale" in our booking form — no invasive paperwork or stigma.',
  },
  {
    q: 'Is my identity and everything I share strictly confidential?',
    a: 'Yes. Every session — online or at our Vasant Vihar sanctuary — follows strict clinical confidentiality and ethical guidelines. Your personal details are never shared with family, employers, or third parties.',
  },
  {
    q: 'Can I switch therapists if I don’t feel the right fit?',
    a: 'Absolutely. Therapeutic fit matters deeply. You can request a gentle transfer to another clinician on our team at any time with zero awkwardness.',
  },
  {
    q: 'Do you offer both in-person and online sessions?',
    a: 'Yes. We offer in-person sessions at F7/7, Block F, Vasant Vihar, New Delhi 110057, as well as secure video sessions across India and internationally.',
  },
]

export const VALUE_CARDS = [
  {
    id: 'v1',
    num: '01',
    title: 'Queer & trans affirmative',
    desc: 'Your identity is never a problem to be solved. Our clinicians are trained in affirmative practice, so you spend your session healing, not educating.',
    chips: ['QACP-trained', 'Pronouns first', 'Gender-diverse care'],
    bg: '#E9DFD0',
  },
  {
    id: 'v2',
    num: '02',
    title: 'Sex-positive, kink & poly affirmative',
    desc: 'Desire, consent and relationship structure are talked about openly and without shame, whether monogamous, polyamorous or somewhere in between.',
    chips: ['Consent-centred', 'Non-judgmental', 'All relationship structures'],
    bg: '#E4D3C8',
  },
  {
    id: 'v3',
    num: '03',
    title: 'Trauma-informed',
    desc: 'Safety, choice and pacing come first. You decide what to share and when, and nothing is rushed.',
    chips: ['Paced by you', 'Choice at every step', 'No pressure'],
    bg: '#D6DFD6',
  },
  {
    id: 'v4',
    num: '04',
    title: 'Intersectional & holistic',
    desc: 'Caste, class, body, ability, culture and community all shape mental health. We look at the whole person and the world they live in.',
    chips: ['Whole-person view', 'Culturally aware', 'Neurodiversity-affirming'],
    bg: '#DAD6E4',
  },
  {
    id: 'v5',
    num: '05',
    title: 'Accessible by design',
    desc: 'Sliding scale options, online and in-person sessions, and a website you can adjust to your own eyes and pace.',
    chips: ['Sliding scale', 'Online + Vasant Vihar', 'Accessibility controls'],
    bg: '#D2D9DF',
  },
]

export const FIRST_SESSION_STEPS = [
  {
    num: '01',
    title: 'You reach out, privately',
    desc: 'Pick what you are looking for and a time window. No payment is needed to enquire, and nothing is shared outside the team.',
  },
  {
    num: '02',
    title: 'We match you with a fit',
    desc: 'Share your language, pronouns and preferences, and we suggest a clinician who suits them. You can always switch later.',
  },
  {
    num: '03',
    title: 'Your first 50 minutes',
    desc: 'A gentle, unhurried conversation. Share only what feels safe. We talk through goals, confidentiality and sliding scale if you need it.',
  },
  {
    num: '04',
    title: 'We move at your pace',
    desc: 'Continue weekly, fortnightly or as needed, in Vasant Vihar or online. Your care plan is yours to shape.',
  },
]

export const MANIFESTO_WORDS: { w: string; hl?: boolean }[] = [
  { w: 'Karma' }, { w: 'Care' }, { w: 'is' }, { w: 'an' },
  { w: 'inclusive,', hl: true }, { w: 'affirmative', hl: true }, { w: 'and' }, { w: 'holistic', hl: true },
  { w: 'space' }, { w: 'for' }, { w: 'mental' }, { w: 'health.' },
  { w: 'Queer' }, { w: 'and' }, { w: 'trans' }, { w: 'affirmative,', hl: true },
  { w: 'sex-positive,' }, { w: 'kink' }, { w: 'and' }, { w: 'poly' }, { w: 'affirmative,' },
  { w: 'trauma-informed' }, { w: 'and' }, { w: 'intersectional.' },
  { w: 'However' }, { w: 'you' }, { w: 'love,' }, { w: 'whoever' }, { w: 'you' }, { w: 'are,' },
  { w: "you" }, { w: "don't" }, { w: 'have' }, { w: 'to' }, { w: 'carry' }, { w: 'it' }, { w: 'all' }, { w: 'alone.', hl: true },
]
