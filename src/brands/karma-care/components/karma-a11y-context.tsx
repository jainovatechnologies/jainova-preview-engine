'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface KarmaA11yContextValue {
  colorMode: 'light' | 'dark'
  toggleColorMode: () => void
  textScale: number
  increaseText: () => void
  decreaseText: () => void
  highContrast: boolean
  toggleHighContrast: () => void
  reduceMotion: boolean
  toggleReduceMotion: () => void
  resetA11y: () => void
}

const KarmaA11yContext = createContext<KarmaA11yContextValue | null>(null)

export function KarmaA11yProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('light')
  const [textScale, setTextScale] = useState<number>(1)
  const [highContrast, setHighContrast] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) setReduceMotion(true)
  }, [])

  // Calm, grounding Lenis scroll synced with GSAP ScrollTrigger (disabled when reduceMotion is active)
  useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      ScrollTrigger.refresh()
    }
  }, [reduceMotion])

  const value: KarmaA11yContextValue = {
    colorMode,
    toggleColorMode: () => setColorMode((m) => (m === 'light' ? 'dark' : 'light')),
    textScale,
    increaseText: () => setTextScale((s) => Math.min(1.18, Number((s + 0.08).toFixed(2)))),
    decreaseText: () => setTextScale((s) => Math.max(0.92, Number((s - 0.08).toFixed(2)))),
    highContrast,
    toggleHighContrast: () => setHighContrast((c) => !c),
    reduceMotion,
    toggleReduceMotion: () => setReduceMotion((r) => !r),
    resetA11y: () => {
      setTextScale(1)
      setHighContrast(false)
      setReduceMotion(false)
    },
  }

  return <KarmaA11yContext.Provider value={value}>{children}</KarmaA11yContext.Provider>
}

export function useKarmaA11y(): KarmaA11yContextValue {
  const ctx = useContext(KarmaA11yContext)
  if (!ctx) throw new Error('useKarmaA11y must be used within KarmaA11yProvider')
  return ctx
}
