'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function VvPreloader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('vv-intro-seen') === '1') {
        setVisible(false)
        return
      }
    } catch {
      // ignore
    }

    const start = performance.now()
    const duration = 1150
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        raf = window.requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setVisible(false)
          try {
            window.sessionStorage.setItem('vv-intro-seen', '1')
          } catch {
            // ignore
          }
        }, 220)
      }
    }

    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] px-6 py-8 text-[#FAF9F7] sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.26em] text-white/50">
            <span>VIDESHI VASTRA · JAIPUR</span>
            <span>WINTER &apos;26 ARCHIVE</span>
          </div>

          <div className="my-auto overflow-hidden text-center">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-3xl font-extrabold uppercase tracking-[0.18em] sm:text-6xl lg:text-7xl"
            >
              VIDESHI VASTRA
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-3 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#DFC48F]"
            >
              SEOUL SILHOUETTES · WTP MALL JAIPUR
            </motion.p>
          </div>

          <div className="flex items-end justify-between border-t border-white/15 pt-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
              LOADING LOOKBOOK
            </span>
            <span className="font-heading text-4xl sm:text-6xl font-extrabold tabular-nums tracking-tight">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
