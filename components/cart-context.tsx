'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { CatalogItem } from '@/src/config/types'

export interface CartLine {
  key: string
  item: CatalogItem
  size: string
  color?: string
  quantity: number
}

interface CartContextValue {
  lines: CartLine[]
  wishlistIds: string[]
  isOpen: boolean
  totalCount: number
  subtotal: number
  openCart: () => void
  closeCart: () => void
  addItem: (item: CatalogItem, size: string, openDrawer?: boolean, color?: string) => void
  updateQty: (key: string, delta: number) => void
  removeLine: (key: string) => void
  clearCart: () => void
  toggleWishlist: (id: string) => void
  isWishlisted: (id: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({
  brandSlug,
  children,
}: {
  brandSlug: string
  children: React.ReactNode
}) {
  const storageKey = `jainova-cart-${brandSlug}`
  const wishlistKey = `jainova-wishlist-${brandSlug}`
  const [lines, setLines] = useState<CartLine[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(storageKey)
      if (savedCart) {
        const parsed = JSON.parse(savedCart)
        if (Array.isArray(parsed)) setLines(parsed)
      }
      const savedWish = window.localStorage.getItem(wishlistKey)
      if (savedWish) {
        const parsed = JSON.parse(savedWish)
        if (Array.isArray(parsed)) setWishlistIds(parsed)
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true)
  }, [storageKey, wishlistKey])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(lines))
    } catch {
      // Ignore storage errors
    }
  }, [lines, hydrated, storageKey])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(wishlistKey, JSON.stringify(wishlistIds))
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds, hydrated, wishlistKey])

  const addItem = (item: CatalogItem, size: string, openDrawer = true, color?: string) => {
    const resolvedColor = color ?? item.colors?.[0]
    const key = `${item.id}::${size}::${resolvedColor ?? ''}`
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + 1 } : l))
      }
      return [...prev, { key, item, size, color: resolvedColor, quantity: 1 }]
    })
    if (openDrawer) setIsOpen(true)
  }

  const updateQty = (key: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0)
    )
  }

  const removeLine = (key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
  }

  const clearCart = () => setLines([])

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const value = useMemo<CartContextValue>(() => {
    const totalCount = lines.reduce((sum, l) => sum + l.quantity, 0)
    const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0)
    return {
      lines,
      wishlistIds,
      isOpen,
      totalCount,
      subtotal,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQty,
      removeLine,
      clearCart,
      toggleWishlist,
      isWishlisted: (id: string) => wishlistIds.includes(id),
    }
  }, [lines, wishlistIds, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
