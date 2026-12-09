'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type AvidayThemeMode = 'light' | 'dark'

interface AvidayThemeContextValue {
  mode: AvidayThemeMode
  setMode: (mode: AvidayThemeMode) => void
  toggleMode: () => void
  isLocked: boolean
  setLocked: (locked: boolean) => void
}

const AvidayThemeContext = createContext<AvidayThemeContextValue | null>(null)

export function AvidayThemeProvider({ children }: { children: React.ReactNode }) {
  // Default = Crisp Studio Light Mode
  const [mode, setMode] = useState<AvidayThemeMode>('light')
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
          '--av-bg': '#F8F7F4',
          '--av-surface': '#FFFFFF',
          '--av-surface-alt': '#EFECE6',
          '--av-ink': '#111116',
          '--av-ink-muted': '#555562',
          '--av-border': 'rgba(17, 17, 22, 0.1)',
          '--av-border-strong': 'rgba(17, 17, 22, 0.18)',
          '--av-accent': '#EA580C',
          '--av-accent-soft': 'rgba(234, 88, 12, 0.1)',
          '--av-indigo': '#2563EB',
          '--av-cta-bg': '#111116',
          '--av-cta-fg': '#FFFFFF',
        } as React.CSSProperties)
      : ({
          '--av-bg': '#0B0B10',
          '--av-surface': '#13131C',
          '--av-surface-alt': '#101017',
          '--av-ink': '#F5F5F7',
          '--av-ink-muted': '#A6A6B5',
          '--av-border': 'rgba(245, 245, 247, 0.11)',
          '--av-border-strong': 'rgba(245, 245, 247, 0.2)',
          '--av-accent': '#F97316',
          '--av-accent-soft': 'rgba(249, 115, 22, 0.15)',
          '--av-indigo': '#60A5FA',
          '--av-cta-bg': '#F97316',
          '--av-cta-fg': '#0B0B10',
        } as React.CSSProperties)

  return (
    <AvidayThemeContext.Provider value={{ mode, setMode, toggleMode, isLocked, setLocked }}>
      <div
        data-aviday-theme={mode}
        style={{
          ...cssVars,
          backgroundColor: 'var(--av-bg)',
          color: 'var(--av-ink)',
          fontFamily: 'var(--font-jakarta), sans-serif',
        }}
        className="min-h-screen antialiased transition-colors duration-300 selection:bg-[#F97316] selection:text-white"
      >
        {children}
      </div>
    </AvidayThemeContext.Provider>
  )
}

export function useAvidayTheme() {
  const ctx = useContext(AvidayThemeContext)
  if (!ctx) throw new Error('useAvidayTheme must be used within AvidayThemeProvider')
  return ctx
}
