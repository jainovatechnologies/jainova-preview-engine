'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type PehnavaThemeMode = 'light' | 'dark'

interface PehnavaThemeContextValue {
  mode: PehnavaThemeMode
  setMode: (mode: PehnavaThemeMode) => void
  toggleMode: () => void
  isLocked: boolean
  setLocked: (locked: boolean) => void
}

const PehnavaThemeContext = createContext<PehnavaThemeContextValue | null>(null)

export function PehnavaThemeProvider({ children }: { children: React.ReactNode }) {
  // Default = Warm Jaipur Sandstone Ivory Light Mode
  const [mode, setMode] = useState<PehnavaThemeMode>('light')
  const [isLocked, setLocked] = useState(false)

  useEffect(() => {
    if (!isLocked) return
    const prevHtml = document.documentElement.style.overflow
    const prevBody = document.body.style.overflow
    const prevPad = document.body.style.paddingRight

    const scrollbarW = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`

    return () => {
      document.documentElement.style.overflow = prevHtml
      document.body.style.overflow = prevBody
      document.body.style.paddingRight = prevPad
    }
  }, [isLocked])

  const toggleMode = () => setMode((m) => (m === 'light' ? 'dark' : 'light'))

  const cssVars: React.CSSProperties =
    mode === 'light'
      ? ({
          '--ph-bg': '#FAF6F0',
          '--ph-surface': '#FFFFFF',
          '--ph-surface-alt': '#F2EAE0',
          '--ph-ink': '#1B1618',
          '--ph-ink-muted': '#5E5357',
          '--ph-border': 'rgba(27, 22, 24, 0.1)',
          '--ph-border-strong': 'rgba(27, 22, 24, 0.19)',
          '--ph-pink': '#C8195A',
          '--ph-pink-soft': 'rgba(200, 25, 90, 0.09)',
          '--ph-teal': '#007B8A',
          '--ph-gold': '#B88414',
          '--ph-cta-bg': '#1B1618',
          '--ph-cta-fg': '#FAF6F0',
        } as React.CSSProperties)
      : ({
          '--ph-bg': '#110D0F',
          '--ph-surface': '#1A1417',
          '--ph-surface-alt': '#151013',
          '--ph-ink': '#FAF4EC',
          '--ph-ink-muted': '#B9ACB1',
          '--ph-border': 'rgba(250, 244, 236, 0.12)',
          '--ph-border-strong': 'rgba(250, 244, 236, 0.22)',
          '--ph-pink': '#F04582',
          '--ph-pink-soft': 'rgba(240, 69, 130, 0.15)',
          '--ph-teal': '#22B8C9',
          '--ph-gold': '#E3B341',
          '--ph-cta-bg': '#D81B60',
          '--ph-cta-fg': '#FFFFFF',
        } as React.CSSProperties)

  return (
    <PehnavaThemeContext.Provider value={{ mode, setMode, toggleMode, isLocked, setLocked }}>
      <div
        data-pehnava-theme={mode}
        style={{
          ...cssVars,
          backgroundColor: 'var(--ph-bg)',
          color: 'var(--ph-ink)',
          fontFamily: 'var(--font-jakarta), sans-serif',
        }}
        className="min-h-screen antialiased transition-colors duration-300 selection:bg-[#D81B60] selection:text-white"
      >
        {children}
      </div>
    </PehnavaThemeContext.Provider>
  )
}

export function usePehnavaTheme() {
  const ctx = useContext(PehnavaThemeContext)
  if (!ctx) throw new Error('usePehnavaTheme must be used within PehnavaThemeProvider')
  return ctx
}
