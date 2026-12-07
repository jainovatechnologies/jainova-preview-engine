import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatPrice(amount: number, currency: 'INR' | 'AED' = 'INR'): string {
  if (currency === 'AED') {
    const formatted = new Intl.NumberFormat('en-AE', {
      maximumFractionDigits: 0,
    }).format(amount)
    return `AED ${formatted}`
  }
  return formatINR(amount)
}

export function formatTabbyInstallment(amount: number): string {
  const part = amount / 4
  return `AED ${part.toFixed(2)}`
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const clean = phoneDigits.replace(/\D/g, '')
  const withCountry = clean.length === 10 ? `91${clean}` : clean
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`
}
