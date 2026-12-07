'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { ColorMode } from '@/src/config/types'

interface ThemeModeContextValue {
  colorMode: ColorMode
  toggleColorMode: () => void
  setColorMode: (mode: ColorMode) => void
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null)

export function ThemeModeProvider({
  defaultMode = 'light',
  children,
}: {
  defaultMode?: ColorMode
  children: React.ReactNode
}) {
  const [colorMode, setColorModeState] = useState<ColorMode>(defaultMode)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('jainova-preview-theme')
      if (saved === 'light' || saved === 'dark') {
        setColorModeState(saved)
      }
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const setColorMode = (mode: ColorMode) => {
    setColorModeState(mode)
    try {
      window.localStorage.setItem('jainova-preview-theme', mode)
    } catch {
      // Ignore storage access errors
    }
  }

  const toggleColorMode = () => {
    setColorMode(colorMode === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeModeContext.Provider value={{ colorMode, toggleColorMode, setColorMode }}>
      {children}
    </ThemeModeContext.Provider>
  )
}

export function useThemeMode(): ThemeModeContextValue {
  const ctx = useContext(ThemeModeContext)
  if (!ctx) throw new Error('useThemeMode must be used within ThemeModeProvider')
  return ctx
}
