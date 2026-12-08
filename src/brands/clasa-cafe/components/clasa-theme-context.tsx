'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type ClasaThemeMode = 'light' | 'dark'

interface ClasaThemeContextValue {
  mode: ClasaThemeMode
  setMode: (mode: ClasaThemeMode) => void
  toggleMode: () => void
  isLocked: boolean
  setLocked: (locked: boolean) => void
}

const ClasaThemeContext = createContext<ClasaThemeContextValue | null>(null)

export function ClasaThemeProvider({ children }: { children: React.ReactNode }) {
  // Default is LIGHT mode (Sunlit Canopy)
  const [mode, setMode] = useState<ClasaThemeMode>('light')
  const [isLocked, setLocked] = useState(false)

  // Lock background scroll completely whenever any drawer / modal is open (zero double scrollbars)
  useEffect(() => {
    if (!isLocked) return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPaddingRight = document.body.style.paddingRight

    const scrollbarW = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.paddingRight = prevBodyPaddingRight
    }
  }, [isLocked])

  const toggleMode = () => setMode((m) => (m === 'light' ? 'dark' : 'light'))

  const cssVars: React.CSSProperties =
    mode === 'light'
      ? ({
          '--cc-bg': '#FAF6F0',
          '--cc-surface': '#FFFFFF',
          '--cc-surface-alt': '#F1EAE0',
          '--cc-ink': '#171513',
          '--cc-ink-muted': '#5E564D',
          '--cc-border': 'rgba(23, 21, 19, 0.11)',
          '--cc-border-strong': 'rgba(23, 21, 19, 0.2)',
          '--cc-gold': '#9A6B2F',
          '--cc-gold-soft': 'rgba(154, 107, 47, 0.11)',
          '--cc-green': '#1E3F2F',
          '--cc-cta-bg': '#171513',
          '--cc-cta-fg': '#FAF6F0',
        } as React.CSSProperties)
      : ({
          '--cc-bg': '#0F0E0D',
          '--cc-surface': '#181614',
          '--cc-surface-alt': '#141311',
          '--cc-ink': '#F5EFE6',
          '--cc-ink-muted': '#B5ACA0',
          '--cc-border': 'rgba(245, 239, 230, 0.12)',
          '--cc-border-strong': 'rgba(245, 239, 230, 0.22)',
          '--cc-gold': '#D9AA5F',
          '--cc-gold-soft': 'rgba(217, 170, 95, 0.14)',
          '--cc-green': '#68A384',
          '--cc-cta-bg': '#D9AA5F',
          '--cc-cta-fg': '#0F0E0D',
        } as React.CSSProperties)

  return (
    <ClasaThemeContext.Provider value={{ mode, setMode, toggleMode, isLocked, setLocked }}>
      <div
        data-clasa-theme={mode}
        style={{
          ...cssVars,
          backgroundColor: 'var(--cc-bg)',
          color: 'var(--cc-ink)',
          fontFamily: 'var(--font-jakarta), sans-serif',
        }}
        className="min-h-screen antialiased transition-colors duration-300 selection:bg-[#D4A45A] selection:text-[#0F0E0D]"
      >
        {children}
      </div>
    </ClasaThemeContext.Provider>
  )
}

export function useClasaTheme() {
  const ctx = useContext(ClasaThemeContext)
  if (!ctx) throw new Error('useClasaTheme must be used within ClasaThemeProvider')
  return ctx
}
