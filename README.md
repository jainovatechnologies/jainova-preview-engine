# Jainova Brand-Custom Live Preview Engine

High-converting, subdomain-routed live preview engine for **Jainova Technologies** (`*.jainovatechnologies.com`).

## 15-Minute New Prospect Workflow

1. Duplicate `src/config/brands/videshi-vastra.ts` → `src/config/brands/<brand-slug>.ts`
2. Choose `preset`:
   - `'dark-editorial-luxury'` — Menswear, streetwear, luxury apparel, jewellery
   - `'warm-royal-ethnic'` — Bridal lehengas, kurtis, sarees, ethnic boutiques
   - `'clean-clinical-trust'` — Dental, skin & aesthetic clinics
3. Choose `mode`:
   - `'ecommerce'` — Size selector (M–XXL) + Cart/Prepaid UPI/WhatsApp Checkout Drawer (+ optional IG Comment-to-DM simulator)
   - `'clinic'` — Zero cart/sizes; interactive 1-click WhatsApp Appointment Slot Booking desk
   - `'jewellery'` — Viewing Tray + WhatsApp reservation flow
4. Drop 4–6 client photos into `public/images/<brand-slug>/` and register the config in `src/config/brand.config.ts`.
5. Push to GitHub → Vercel deploys once, and `<subdomain>.jainovatechnologies.com` goes live automatically.

## Local Testing

```bash
npm run dev
```

- Default (Videshi Vastra): `http://localhost:3000`
- Explicit brand query: `http://localhost:3000/?brand=videshivastra`
- Test Warm Royal Ethnic preset: `http://localhost:3000/?brand=royal-ethnic`
- Test Clean Clinical Trust (Clinic mode): `http://localhost:3000/?brand=clinical-trust`
- Wildcard subdomain locally: `http://videshivastra.localhost:3000`

## Vercel Wildcard Subdomain Setup (One-Time)

1. Deploy this repo to Vercel.
2. Add domain `*.jainovatechnologies.com` in Vercel Project Settings → Domains.
3. Add a wildcard CNAME record `*` → `cname.vercel-dns.com` in your DNS provider.
