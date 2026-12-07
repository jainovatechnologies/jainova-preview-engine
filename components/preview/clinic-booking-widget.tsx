'use client'

import React, { useState } from 'react'
import { CalendarCheck2, Clock, MessageCircle, ShieldCheck, Stethoscope } from 'lucide-react'
import type { BrandConfig, CatalogItem } from '@/src/config/types'
import type { ThemePreset } from '@/src/themes/presets'
import { buildWhatsAppUrl, cn, formatINR } from '@/lib/utils'

interface ClinicBookingWidgetProps {
  brand: BrandConfig
  theme: ThemePreset
  selectedService: CatalogItem
  onSelectService: (item: CatalogItem) => void
}

export function ClinicBookingWidget({
  brand,
  theme,
  selectedService,
  onSelectService,
}: ClinicBookingWidgetProps) {
  const booking = brand.clinicBooking
  const [selectedDay, setSelectedDay] = useState(booking?.days[0] ?? 'Today')
  const [selectedSlot, setSelectedSlot] = useState(booking?.slots[1] ?? '12:30 PM')
  const [patientName, setPatientName] = useState('')

  if (!booking?.enabled) return null

  const whatsappMessage = [
    `Hello ${brand.brand.name} 👋`,
    `I'd like to confirm a clinic appointment slot:`,
    '',
    `Treatment: ${selectedService.name} (${formatINR(selectedService.price)})`,
    `Preferred Day: ${selectedDay}`,
    `Preferred Time: ${selectedSlot}`,
    patientName.trim() ? `Patient Name: ${patientName.trim()}` : null,
    '',
    `Please confirm availability at ${brand.brand.landmark}.`,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappUrl = buildWhatsAppUrl(brand.brand.whatsappDigits, whatsappMessage)

  return (
    <section id="appointment-desk" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div
        className={cn('border p-6 sm:p-8 lg:p-10', theme.classes.cardRadius)}
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Context */}
          <div className="lg:col-span-5">
            <div
              className={cn(
                'inline-flex items-center gap-2 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]',
                theme.classes.pillRadius
              )}
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              1-Click Appointment Desk
            </div>

            <h2
              className={cn('font-heading mt-4 text-3xl sm:text-4xl', theme.classes.headingStyle)}
              style={{ color: 'var(--ink)' }}
            >
              Reserve Your Verified Clinic Slot
            </h2>

            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Choose your treatment and preferred time slot. One tap sends a pre-formatted booking
              request straight to the clinic reception on WhatsApp.
            </p>

            <div
              className={cn('mt-6 space-y-2.5 border p-4 text-xs', theme.classes.cardRadius)}
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
            >
              <p className="flex items-center gap-2 font-semibold" style={{ color: 'var(--ink)' }}>
                <Stethoscope className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                {booking.doctorOrLead}
              </p>
              <p className="flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
                <ShieldCheck className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                {brand.brand.paymentNote}
              </p>
            </div>
          </div>

          {/* Right Interactive Picker */}
          <div className="space-y-5 lg:col-span-7">
            {/* Step 1: Treatment */}
            <div>
              <label
                className="block text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                1. Selected Treatment
              </label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {brand.catalog.items.map((item) => {
                  const active = item.id === selectedService.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectService(item)}
                      className={cn(
                        'flex items-center justify-between border px-3.5 py-2.5 text-left text-xs font-semibold transition-all',
                        theme.classes.buttonRadius
                      )}
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                        color: active ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      <span className="truncate pr-2">{item.name}</span>
                      <span className="shrink-0 font-bold">{formatINR(item.price)}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Day + Time Slot */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="block text-[11px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  2. Preferred Day
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {booking.days.map((day) => {
                    const active = selectedDay === day
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={cn(
                          'border px-3 py-2 text-xs font-bold transition-all',
                          theme.classes.buttonRadius
                        )}
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg)',
                          color: active ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label
                  className="block text-[11px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  3. Patient Name (Optional)
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter your name"
                  className={cn(
                    'mt-2 w-full border px-3.5 py-2 text-xs outline-none',
                    theme.classes.buttonRadius
                  )}
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Clock className="h-3.5 w-3.5" />
                4. Choose Time Slot
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {booking.slots.map((slot) => {
                  const active = selectedSlot === slot
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={cn(
                        'border px-3.5 py-2 text-xs font-bold transition-all',
                        theme.classes.buttonRadius
                      )}
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg)',
                        color: active ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 1-Click WhatsApp Confirmation */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'flex w-full items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.14em] transition-opacity hover:opacity-90',
                theme.classes.buttonRadius
              )}
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Confirm {selectedDay} · {selectedSlot} on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
