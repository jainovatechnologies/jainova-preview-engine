'use client'

import React, { useEffect, useRef } from 'react'
import { useKarmaA11y } from './karma-a11y-context'

export function KarmaAuraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { reduceMotion, colorMode } = useKarmaA11y()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)
    let raf = 0
    let t = 0
    const mouse = { x: width * 0.62, y: height * 0.42, tx: width * 0.62, ty: height * 0.42 }

    const onResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - rect.left
      mouse.ty = e.clientY - rect.top
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove, { passive: true })

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      // Smooth inertial pointer follow
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04

      // Calm 8-second breathing wave (inhale 4s / exhale 4s)
      const breath = reduceMotion ? 0 : Math.sin(t * 0.014) * 32

      const blobs = [
        {
          x: mouse.x,
          y: mouse.y,
          r: Math.min(width, height) * 0.42 + breath,
          color: colorMode === 'dark' ? 'rgba(139, 92, 246, 0.24)' : 'rgba(91, 44, 134, 0.16)',
        },
        {
          x: width * 0.78 + Math.cos(t * 0.009) * 36,
          y: height * 0.28 + Math.sin(t * 0.011) * 28,
          r: Math.min(width, height) * 0.36 - breath * 0.6,
          color: colorMode === 'dark' ? 'rgba(217, 75, 43, 0.20)' : 'rgba(217, 75, 43, 0.14)',
        },
        {
          x: width * 0.22 + Math.sin(t * 0.008) * 30,
          y: height * 0.72 + Math.cos(t * 0.01) * 24,
          r: Math.min(width, height) * 0.34 + breath * 0.5,
          color: colorMode === 'dark' ? 'rgba(47, 133, 90, 0.16)' : 'rgba(47, 93, 80, 0.11)',
        },
      ]

      for (const b of blobs) {
        const grad = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, Math.max(80, b.r))
        grad.addColorStop(0, b.color)
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(b.x, b.y, Math.max(80, b.r), 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduceMotion) {
        t += 1
        raf = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [reduceMotion, colorMode])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
