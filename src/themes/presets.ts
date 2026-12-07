import type { ColorMode, ThemePresetId } from '@/src/config/types'

export interface ThemeTokens {
  '--bg': string
  '--surface': string
  '--surface-elevated': string
  '--ink': string
  '--ink-muted': string
  '--accent': string
  '--accent-ink': string
  '--accent-soft': string
  '--border': string
  '--border-strong': string
  '--badge-bg': string
  '--badge-ink': string
  '--font-heading': string
  '--font-sans': string
}

export interface ThemePreset {
  id: ThemePresetId
  name: string
  description: string
  light: ThemeTokens
  dark: ThemeTokens
  classes: {
    cardRadius: string
    buttonRadius: string
    imageRadius: string
    pillRadius: string
    headingStyle: string
    cardHover: string
  }
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  'dark-editorial-luxury': {
    id: 'dark-editorial-luxury',
    name: 'Editorial Luxury',
    description: 'Zara / Rare Rabbit / Bluorng high-contrast luxury editorial aesthetic with crisp light default & obsidian dark mode.',
    light: {
      '--bg': '#FAF9F7',
      '--surface': '#FFFFFF',
      '--surface-elevated': '#F3F1EC',
      '--ink': '#0F0F10',
      '--ink-muted': '#5A5854',
      '--accent': '#111111',
      '--accent-ink': '#FFFFFF',
      '--accent-soft': 'rgba(17, 17, 17, 0.06)',
      '--border': '#E8E4DC',
      '--border-strong': '#D4CEC3',
      '--badge-bg': '#F3EFE6',
      '--badge-ink': '#7C5D29',
      '--font-heading': 'var(--font-jakarta), system-ui, sans-serif',
      '--font-sans': 'var(--font-inter), system-ui, sans-serif',
    },
    dark: {
      '--bg': '#09090B',
      '--surface': '#111114',
      '--surface-elevated': '#19191E',
      '--ink': '#F5F2EB',
      '--ink-muted': '#A39F96',
      '--accent': '#C9A96E',
      '--accent-ink': '#09090B',
      '--accent-soft': 'rgba(201, 169, 110, 0.14)',
      '--border': '#232228',
      '--border-strong': '#383640',
      '--badge-bg': 'rgba(201, 169, 110, 0.12)',
      '--badge-ink': '#DFC48F',
      '--font-heading': 'var(--font-jakarta), system-ui, sans-serif',
      '--font-sans': 'var(--font-inter), system-ui, sans-serif',
    },
    classes: {
      cardRadius: 'rounded-sm',
      buttonRadius: 'rounded-xs',
      imageRadius: 'rounded-xs',
      pillRadius: 'rounded-xs',
      headingStyle: 'tracking-[-0.03em] font-semibold',
      cardHover: 'hover:border-[var(--border-strong)] transition-all duration-300',
    },
  },
  'warm-royal-ethnic': {
    id: 'warm-royal-ethnic',
    name: 'Warm Royal Ethnic',
    description: 'Jaypore / Nicobar modern Jaipur ethnic boutique aesthetic — warm ivory, deep sindoor maroon & subtle zari gold.',
    light: {
      '--bg': '#FBF8F3',
      '--surface': '#FFFFFF',
      '--surface-elevated': '#F4EDE2',
      '--ink': '#1D1614',
      '--ink-muted': '#665752',
      '--accent': '#7A1F2B',
      '--accent-ink': '#FFFDF9',
      '--accent-soft': 'rgba(122, 31, 43, 0.08)',
      '--border': '#EAE1D3',
      '--border-strong': '#D5C3A8',
      '--badge-bg': 'rgba(184, 134, 59, 0.12)',
      '--badge-ink': '#7A1F2B',
      '--font-heading': 'var(--font-jost), system-ui, sans-serif',
      '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
    },
    dark: {
      '--bg': '#140E0F',
      '--surface': '#1D1416',
      '--surface-elevated': '#281C1E',
      '--ink': '#FAF4EA',
      '--ink-muted': '#BCA99A',
      '--accent': '#D9B26B',
      '--accent-ink': '#140E0F',
      '--accent-soft': 'rgba(217, 178, 107, 0.14)',
      '--border': '#332225',
      '--border-strong': '#4E3438',
      '--badge-bg': 'rgba(217, 178, 107, 0.14)',
      '--badge-ink': '#E9C682',
      '--font-heading': 'var(--font-jost), system-ui, sans-serif',
      '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
    },
    classes: {
      cardRadius: 'rounded-xl',
      buttonRadius: 'rounded-full',
      imageRadius: 'rounded-t-xl',
      pillRadius: 'rounded-full',
      headingStyle: 'tracking-[-0.015em] font-medium',
      cardHover: 'hover:border-[#C5A46D] hover:shadow-lg transition-all duration-300',
    },
  },
  'clean-clinical-trust': {
    id: 'clean-clinical-trust',
    name: 'Clean Clinical Trust',
    description: 'Calm medical clarity and high-conversion appointment booking for dental, skin & aesthetic clinics.',
    light: {
      '--bg': '#F8FAFC',
      '--surface': '#FFFFFF',
      '--surface-elevated': '#F1F5F9',
      '--ink': '#0F172A',
      '--ink-muted': '#475569',
      '--accent': '#0F766E',
      '--accent-ink': '#FFFFFF',
      '--accent-soft': 'rgba(15, 118, 110, 0.09)',
      '--border': '#E2E8F0',
      '--border-strong': '#CBD5E1',
      '--badge-bg': 'rgba(15, 118, 110, 0.10)',
      '--badge-ink': '#0F766E',
      '--font-heading': 'var(--font-instrument), Georgia, serif',
      '--font-sans': 'var(--font-dmsans), system-ui, sans-serif',
    },
    dark: {
      '--bg': '#0B1117',
      '--surface': '#111A22',
      '--surface-elevated': '#18242F',
      '--ink': '#F1F5F9',
      '--ink-muted': '#94A3B8',
      '--accent': '#2DD4BF',
      '--accent-ink': '#0B1117',
      '--accent-soft': 'rgba(45, 212, 191, 0.14)',
      '--border': '#1E2D3B',
      '--border-strong': '#334155',
      '--badge-bg': 'rgba(45, 212, 191, 0.12)',
      '--badge-ink': '#5EEAD4',
      '--font-heading': 'var(--font-instrument), Georgia, serif',
      '--font-sans': 'var(--font-dmsans), system-ui, sans-serif',
    },
    classes: {
      cardRadius: 'rounded-2xl',
      buttonRadius: 'rounded-xl',
      imageRadius: 'rounded-xl',
      pillRadius: 'rounded-full',
      headingStyle: 'tracking-[-0.02em] font-normal',
      cardHover: 'hover:border-[var(--accent)]/50 hover:shadow-md transition-all duration-200',
    },
  },
  'dubai-luxury-jewellery': {
    id: 'dubai-luxury-jewellery',
    name: 'Dubai Fine Jewellery',
    description: 'Cartier / Messika / Malabar Luxe aesthetic — Deep Peacock Teal, Brushed Champagne Gold & Warm White Marble.',
    light: {
      '--bg': '#FAF9F6',
      '--surface': '#FFFFFF',
      '--surface-elevated': '#F2EFE9',
      '--ink': '#111315',
      '--ink-muted': '#555A5E',
      '--accent': '#0D5C63',
      '--accent-ink': '#FFFFFF',
      '--accent-soft': 'rgba(13, 92, 99, 0.08)',
      '--border': '#E7E1D6',
      '--border-strong': '#C8A45D',
      '--badge-bg': 'rgba(200, 164, 93, 0.14)',
      '--badge-ink': '#8A6925',
      '--font-heading': 'var(--font-cinzel), Georgia, serif',
      '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
    },
    dark: {
      '--bg': '#0A0F10',
      '--surface': '#111A1C',
      '--surface-elevated': '#172326',
      '--ink': '#F7F5F0',
      '--ink-muted': '#A6B0B2',
      '--accent': '#C8A45D',
      '--accent-ink': '#0A0F10',
      '--accent-soft': 'rgba(200, 164, 93, 0.14)',
      '--border': '#1E2D30',
      '--border-strong': '#324B50',
      '--badge-bg': 'rgba(13, 92, 99, 0.28)',
      '--badge-ink': '#DFC48F',
      '--font-heading': 'var(--font-cinzel), Georgia, serif',
      '--font-sans': 'var(--font-jakarta), system-ui, sans-serif',
    },
    classes: {
      cardRadius: 'rounded-sm',
      buttonRadius: 'rounded-xs',
      imageRadius: 'rounded-xs',
      pillRadius: 'rounded-xs',
      headingStyle: 'tracking-[0.02em] font-medium',
      cardHover: 'hover:border-[#C8A45D] hover:shadow-md transition-all duration-300',
    },
  },
}

export function getResolvedTheme(
  id: ThemePresetId,
  colorMode: ColorMode,
  customAccent?: string
): { preset: ThemePreset; tokens: ThemeTokens; colorMode: ColorMode } {
  const preset = THEME_PRESETS[id]
  const baseTokens = colorMode === 'dark' ? preset.dark : preset.light
  const tokens: ThemeTokens = customAccent
    ? { ...baseTokens, '--accent': customAccent }
    : baseTokens
  return { preset, tokens, colorMode }
}
