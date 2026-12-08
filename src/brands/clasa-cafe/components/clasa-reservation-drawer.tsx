'use client'

import React, { useEffect, useState } from 'react'
import { Calendar, Clock, Minus, Plus, Users, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'
import { buildWhatsAppUrl } from '@/lib/utils'
import { CLASA_INFO, CLASA_MENU_ITEMS } from '../clasa-data'
import { useClasaTheme } from './clasa-theme-context'

interface ClasaReservationDrawerProps {
  open: boolean
  initialTab: 'table' | 'order'
  cart: Record<string, number>
  onAdd: (id: string) => void
  onRemove: (id: string) => void
  onClose: () => void
}

const SLOTS = ['10:30 AM (Morning)', '2:00 PM (Afternoon)', '5:30 PM (Golden Hour)', '8:00 PM (Fairy Lights)']
const ZONES = ['Scalloped Canopy', 'Fairy-Light Courtyard', 'Cozy Corner', 'Group Table (6+)']

export function ClasaReservationDrawer({
  open,
  initialTab,
  cart,
  onAdd,
  onRemove,
  onClose,
}: ClasaReservationDrawerProps) {
  const { setLocked } = useClasaTheme()
  const [tab, setTab] = useState<'table' | 'order'>(initialTab)
  const [guestName, setGuestName] = useState('')
  const [guests, setGuests] = useState('2 Guests')
  const [slot, setSlot] = useState(SLOTS[3])
  const [zone, setZone] = useState(ZONES[1])
  const [note, setNote] = useState('')

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab, open])

  // Lock background page scroll + Lenis completely when drawer is open (fixes double scrollbar!)
  useEffect(() => {
    setLocked(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setLocked(false)
    }
  }, [open, onClose, setLocked])

  if (!open) return null

  const orderedItems = CLASA_MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0)
  const orderTotal = orderedItems.reduce((sum, i) => sum + (cart[i.id] ?? 0) * i.price, 0)

  const tableMsg = [
    'Hi Clasa Cafe! I would like to reserve a table:',
    `• Name: ${guestName.trim() || 'Guest'}`,
    `• Guests: ${guests}`,
    `• Preferred Time: ${slot}`,
    `• Seating Preference: ${zone}`,
    note.trim() ? `• Note: ${note.trim()}` : null,
    orderedItems.length > 0
      ? `• Pre-order items: ${orderedItems.map((i) => `${i.name} x${cart[i.id]}`).join(', ')} (₹${orderTotal})`
      : null,
  ]
    .filter(Boolean)
    .join('\n')

  const orderMsg = [
    'Hi Clasa Cafe! I would like to place a direct table / takeaway pre-order:',
    `• Name: ${guestName.trim() || 'Guest'}`,
    ...orderedItems.map((i) => `• ${i.name} × ${cart[i.id]} = ₹${i.price * (cart[i.id] ?? 0)}`),
    `• Total: ₹${orderTotal}`,
    note.trim() ? `• Note: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const waUrl = buildWhatsAppUrl(CLASA_INFO.phoneRaw, tab === 'table' ? tableMsg : orderMsg)

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Clasa Cafe Table Reservation and Direct Order"
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-md flex-col shadow-2xl"
        style={{ backgroundColor: 'var(--cc-bg)', color: 'var(--cc-ink)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--cc-border)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--cc-gold)' }}>
              Direct · Zero Commission
            </p>
            <h2 className="mt-0.5 text-lg font-bold">Clasa Courtyard</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--cc-border-strong)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switch */}
        <div
          className="grid shrink-0 grid-cols-2 gap-2 border-b p-4"
          style={{ borderColor: 'var(--cc-border)' }}
        >
          <button
            type="button"
            onClick={() => setTab('table')}
            className="rounded-full py-2.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: tab === 'table' ? 'var(--cc-cta-bg)' : 'var(--cc-surface)',
              color: tab === 'table' ? 'var(--cc-cta-fg)' : 'var(--cc-ink-muted)',
            }}
          >
            Reserve a Table
          </button>
          <button
            type="button"
            onClick={() => setTab('order')}
            className="rounded-full py-2.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: tab === 'order' ? 'var(--cc-cta-bg)' : 'var(--cc-surface)',
              color: tab === 'order' ? 'var(--cc-cta-fg)' : 'var(--cc-ink-muted)',
            }}
          >
            Pre-Order ({orderedItems.reduce((s, i) => s + (cart[i.id] ?? 0), 0)})
          </button>
        </div>

        {/* Body (single clean internal scroll container, isolated from Lenis) */}
        <div
          data-lenis-prevent
          className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5"
        >
          <div>
            <label
              htmlFor="clasa-guest-name"
              className="block text-xs font-semibold"
              style={{ color: 'var(--cc-ink-muted)' }}
            >
              Your Name
            </label>
            <input
              id="clasa-guest-name"
              name="guestName"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Aarav / Priya"
              className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
                color: 'var(--cc-ink)',
              }}
            />
          </div>

          {tab === 'table' ? (
            <>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--cc-ink-muted)' }}>
                  <Users className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
                  Party Size
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {['2 Guests', '4 Guests', '6 Guests', '8+ Celebration'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuests(g)}
                      className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: guests === g ? 'var(--cc-gold)' : 'var(--cc-border)',
                        backgroundColor: guests === g ? 'var(--cc-gold-soft)' : 'var(--cc-surface)',
                        color: guests === g ? 'var(--cc-gold)' : 'var(--cc-ink)',
                      }}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--cc-ink-muted)' }}>
                  <Clock className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
                  Preferred Mood &amp; Slot
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className="rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors"
                      style={{
                        borderColor: slot === s ? 'var(--cc-gold)' : 'var(--cc-border)',
                        backgroundColor: slot === s ? 'var(--cc-gold-soft)' : 'var(--cc-surface)',
                        color: slot === s ? 'var(--cc-gold)' : 'var(--cc-ink)',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--cc-ink-muted)' }}>
                  <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--cc-gold)' }} />
                  Seating Zone
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ZONES.map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZone(z)}
                      className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: zone === z ? 'var(--cc-gold)' : 'var(--cc-border)',
                        backgroundColor: zone === z ? 'var(--cc-gold-soft)' : 'var(--cc-surface)',
                        color: zone === z ? 'var(--cc-gold)' : 'var(--cc-ink)',
                      }}
                    >
                      {z}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              {orderedItems.length === 0 ? (
                <div
                  className="rounded-2xl border p-5 text-center text-xs"
                  style={{
                    borderColor: 'var(--cc-border)',
                    backgroundColor: 'var(--cc-surface)',
                    color: 'var(--cc-ink-muted)',
                  }}
                >
                  No dishes added yet. Tap <strong>+ Add</strong> on any menu item to pre-order for your
                  table or takeaway.
                </div>
              ) : (
                <>
                  {orderedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border p-3.5"
                      style={{
                        borderColor: 'var(--cc-border)',
                        backgroundColor: 'var(--cc-surface)',
                      }}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{item.name}</p>
                        <p className="mt-0.5 text-[11px] font-semibold" style={{ color: 'var(--cc-gold)' }}>
                          ₹{item.price * (cart[item.id] ?? 0)}
                        </p>
                      </div>
                      <div
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-bold"
                        style={{ borderColor: 'var(--cc-border-strong)' }}
                      >
                        <button type="button" onClick={() => onRemove(item.id)} aria-label="Decrease">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span>{cart[item.id]}</span>
                        <button type="button" onClick={() => onAdd(item.id)} aria-label="Increase">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <div
                    className="flex items-center justify-between border-t pt-3 text-sm font-bold"
                    style={{ borderColor: 'var(--cc-border)' }}
                  >
                    <span>Estimated Total</span>
                    <span style={{ color: 'var(--cc-gold)' }}>₹{orderTotal.toLocaleString('en-IN')}</span>
                  </div>
                </>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="clasa-guest-note"
              className="block text-xs font-semibold"
              style={{ color: 'var(--cc-ink-muted)' }}
            >
              Special Request (Optional)
            </label>
            <input
              id="clasa-guest-note"
              name="note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Birthday setup, less spicy, oat/almond preference..."
              className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                borderColor: 'var(--cc-border-strong)',
                backgroundColor: 'var(--cc-surface)',
                color: 'var(--cc-ink)',
              }}
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className="shrink-0 border-t p-5"
          style={{ borderColor: 'var(--cc-border)', backgroundColor: 'var(--cc-surface)' }}
        >
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-sm font-bold transition-opacity hover:opacity-95"
            style={{ backgroundColor: 'var(--cc-cta-bg)', color: 'var(--cc-cta-fg)' }}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{tab === 'table' ? 'Confirm Table on WhatsApp' : 'Send Pre-Order on WhatsApp'}</span>
          </a>
          <p className="mt-2.5 text-center text-[11px]" style={{ color: 'var(--cc-ink-muted)' }}>
            Direct to Clasa Cafe ({CLASA_INFO.phoneDisplay}) · Plot 742, Nirman Nagar
          </p>
        </div>
      </div>
    </div>
  )
}
