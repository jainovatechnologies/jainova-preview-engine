import type { BrandConfig } from '@/src/config/types'

/**
 * Starter template for Preset 3: Clean Clinical Trust (mode: 'clinic')
 * Preview locally with: /?brand=clinical-trust
 */
export const sampleClinicBrand: BrandConfig = {
  slug: 'clinical-trust',
  subdomain: 'clinicaltrust',
  aliases: ['clinic', 'dental', 'skin'],
  preset: 'clean-clinical-trust',
  mode: 'clinic',
  defaultColorMode: 'light',
  brand: {
    name: 'AURA SKIN & DENTAL',
    monogram: 'AS',
    tagline: 'Precision Aesthetics & Digital Dentistry',
    categoryBadge: 'BOARD-CERTIFIED AESTHETIC CLINIC',
    announcementText:
      'US-FDA APPROVED LASERS · ZERO-WAIT SCHEDULED APPOINTMENTS · C-SCHEME, JAIPUR',
    address: 'C-Scheme, Ashok Marg, Jaipur, Rajasthan',
    landmark: 'C-Scheme Medical Plaza · 2nd Floor',
    city: 'Jaipur',
    hours: 'Mon – Sat · 10:00 AM – 7:30 PM',
    whatsappDigits: '919587457977',
    whatsappDisplay: '+91 95874 57977',
    instagramHandle: '@auraclinicjaipur',
    policyLine: 'US-FDA Approved Lasers · Zero-Wait Scheduled Appointments',
    policyPills: [
      'US-FDA Approved Technology',
      'Same-Day Slot Confirmation',
      'Sterilized 1-Patient Suites',
    ],
    paymentNote: 'No advance payment required to hold slot · Instant WhatsApp confirmation',
  },
  hero: {
    eyebrow: 'C-SCHEME, JAIPUR · DERMATOLOGY & SMILE DESIGN',
    headline: 'Clinical Precision.',
    headlineHighlight: 'Natural Confidence.',
    subheadline:
      'Evidence-based skin rejuvenation, laser dermatology, and painless digital dentistry—book your verified consultation slot in 15 seconds.',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Aura Skin and Dental Clinic interior',
    primaryCta: 'Book Appointment Slot',
    secondaryCta: 'Explore Treatments',
    stats: [
      { value: '4.9 ★', label: 'Verified Google Patient Rating' },
      { value: '12+ Yrs', label: 'Lead Specialist Experience' },
      { value: '0 Wait', label: 'Confirmed WhatsApp Slots' },
    ],
  },
  catalog: {
    eyebrow: 'CLINICAL TREATMENTS',
    title: 'Signature Skin & Smile Procedures',
    subtitle: 'Tap any treatment below to pre-select it in our 1-click WhatsApp appointment desk.',
    items: [
      {
        id: 'cl-hydrafacial',
        slug: 'medical-hydrafacial-md',
        name: 'Medical HydraFacial MD',
        category: 'Skin Glow',
        price: 3500,
        badge: 'Most Booked',
        duration: '45 mins',
        spec: 'Deep Pore Detox + Peptide Infusion',
        description: 'Zero-downtime medical-grade glow facial ideal before weddings and events.',
        image:
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'cl-smile-design',
        slug: 'digital-smile-makeover',
        name: 'Digital Smile Makeover',
        category: 'Dentistry',
        price: 1500,
        badge: '3D Scan Included',
        duration: '30 mins',
        spec: 'Intraoral 3D Preview · Consultation',
        description: 'Preview your post-treatment smile digitally before committing to veneers or aligners.',
        image:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'cl-laser-toning',
        slug: 'q-switch-laser-toning',
        name: 'Q-Switch Laser Toning',
        category: 'Pigmentation',
        price: 4200,
        badge: 'US-FDA',
        duration: '30 mins',
        spec: 'Melasma & Tan Reduction',
        description: 'Targeted pigment correction performed directly by our senior dermatologist.',
        image:
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85',
      },
      {
        id: 'cl-aligners',
        slug: 'invisible-clear-aligners',
        name: 'Invisible Clear Aligners',
        category: 'Orthodontics',
        price: 999,
        badge: 'Free Assessment',
        duration: '25 mins',
        spec: 'Digital Bite Analysis',
        description: 'Discreet, removable orthodontic aligners tailored with 3D precision.',
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },
  clinicBooking: {
    enabled: true,
    doctorOrLead: 'Dr. Ananya Sharma, MD (Dermatology)',
    consultationLabel: 'Priority Clinic Consultation',
    consultationFee: 700,
    days: ['Today', 'Tomorrow', 'This Saturday'],
    slots: ['11:00 AM', '12:30 PM', '04:00 PM', '05:30 PM', '06:45 PM'],
  },
}
