'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type TTThemeMode = 'light' | 'dark'

interface TTThemeContextValue {
  mode: TTThemeMode
  setMode: (mode: TTThemeMode) => void
  toggleMode: () => void
  isLocked: boolean
  setLocked: (locked: boolean) => void
}

const TTThemeContext = createContext<TTThemeContextValue | null>(null)

export function TTThemeProvider({ children }: { children: React.ReactNode }) {
  // Default = Crisp Editorial Light Mode
  const [mode, setMode] = useState<TTThemeMode>('light')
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
          '--tt-bg': '#F8F7F4',
          '--tt-surface': '#FFFFFF',
          '--tt-surface-alt': '#EFECE6',
          '--tt-ink': '#0F0F12',
          '--tt-ink-muted': '#55555F',
          '--tt-border': 'rgba(15, 15, 18, 0.1)',
          '--tt-border-strong': 'rgba(15, 15, 18, 0.19)',
          '--tt-gold': '#A67822',
          '--tt-gold-soft': 'rgba(166, 120, 34, 0.11)',
          '--tt-cta-bg': '#0F0F12',
          '--tt-cta-fg': '#F8F7F4',
        } as React.CSSProperties)
      : ({
          '--tt-bg': '#0A0A0C',
          '--tt-surface': '#131317',
          '--tt-surface-alt': '#0F0F13',
          '--tt-ink': '#F6F5F2',
          '--tt-ink-muted': '#A6A4AE',
          '--tt-border': 'rgba(246, 245, 242, 0.11)',
          '--tt-border-strong': 'rgba(246, 245, 242, 0.2)',
          '--tt-gold': '#E0B454',
          '--tt-gold-soft': 'rgba(224, 180, 84, 0.14)',
          '--tt-cta-bg': '#E0B454',
          '--tt-cta-fg': '#0A0A0C',
        } as React.CSSProperties)

  return (
    <TTThemeContext.Provider value={{ mode, setMode, toggleMode, isLocked, setLocked }}>
      <div
        data-tt-theme={mode}
        style={{
          ...cssVars,
          backgroundColor: 'var(--tt-bg)',
          color: 'var(--tt-ink)',
          fontFamily: 'var(--font-jakarta), sans-serif',
        }}
        className="min-h-screen antialiased transition-colors duration-300 selection:bg-[#E0B454] selection:text-[#0A0A0C]"
      >
        {children}
      </div>
    </TTThemeContext.Provider>
  )
}

export function useTTTheme() {
  const ctx = useContext(TTThemeContext)
  if (!ctx) throw new Error('useTTTheme must be used within TTThemeProvider')
  return ctx
}
