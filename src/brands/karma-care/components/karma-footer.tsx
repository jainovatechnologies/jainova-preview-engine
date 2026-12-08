import React from 'react'
import { MapPin, Mail, ArrowUpRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon'

export function KarmaFooter() {
  return (
    <footer
      className="border-t pb-24 lg:pb-10"
      style={{
        borderColor: 'var(--kc-border)',
        backgroundColor: 'var(--kc-bg)',
        color: 'var(--kc-ink)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/images/karma-care/logo.png"
              alt="Karma Care logo"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--kc-ink-muted)' }}>
              Karma Center for Counselling &amp; Well-being — an intersectional, queer &amp; trans
              affirmative, trauma-informed mental health sanctuary in New Delhi &amp; online across
              India.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--kc-ink-muted)' }}>
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#services" className="hover:underline">Services we provide</a></li>
              <li><a href="#team" className="hover:underline">Our affirming team</a></li>
              <li><a href="#sliding-scale" className="hover:underline">Sliding scale care</a></li>
              <li><a href="#events" className="hover:underline">Events &amp; workshops</a></li>
              <li><a href="#crisis" className="hover:underline">Crisis helplines</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--kc-ink-muted)' }}>
              Vasant Vihar Sanctuary
            </p>
            <div className="mt-4 space-y-3 text-sm" style={{ color: 'var(--kc-ink-muted)' }}>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--kc-plum)' }} />
                <span>F7/7, Block F, Vasant Vihar, New Delhi 110057</span>
              </p>
              <a
                href="https://wa.me/919821477730"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-medium hover:underline"
                style={{ color: 'var(--kc-ink)' }}
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>+91 98214 77730</span>
              </a>
              <a href="mailto:admin@karmacare.in" className="flex items-center gap-2.5 hover:underline">
                <Mail className="h-4 w-4" style={{ color: 'var(--kc-plum)' }} />
                <span>admin@karmacare.in</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-center sm:flex-row sm:text-left"
          style={{ borderColor: 'var(--kc-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--kc-ink-muted)' }}>
            © 2026 Karma Care · All rights reserved · Confidential &amp; Inclusive Mental Health Care.
          </p>

          <a
            href="https://www.jainovatechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-opacity hover:opacity-80"
            style={{
              borderColor: 'var(--kc-border-strong)',
              backgroundColor: 'var(--kc-surface)',
              color: 'var(--kc-ink-muted)',
            }}
          >
            <span>Redesign Concept by</span>
            <strong style={{ color: 'var(--kc-ink)' }}>Jainova Technologies</strong>
            <ArrowUpRight className="h-3 w-3" style={{ color: 'var(--kc-plum)' }} />
          </a>
        </div>
      </div>
    </footer>
  )
}
