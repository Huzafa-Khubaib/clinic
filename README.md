# Crystal Dental & Derma Clinics — Website Concept

A premium, bilingual (English / Arabic) website concept for **Crystal Dental & Derma Clinics** in Al Khobar, Saudi Arabia. Built with the Next.js App Router, TypeScript, Tailwind CSS v4 and Framer Motion.

> **Design concept by Ethical Technology.**
> This is a presentation-ready concept, not a live clinical booking system. Doctor profiles, testimonials and photography are placeholders. See [Before going live](#before-going-live).

---

## Quick start

```bash
npm install
npm run dev
```

Open:

- English: [http://localhost:3000/en](http://localhost:3000/en)
- Arabic: [http://localhost:3000/ar](http://localhost:3000/ar)

The root URL redirects to `/en`.

### Production build

```bash
npm run build
npm run start
```

### Useful scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the local development server |
| `npm run build`     | Create a production build        |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run a full TypeScript check      |

### Environment variables

Copy `.env.example` to `.env.local` and set the public production URL:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This value is used for canonical URLs, hreflang tags, Open Graph URLs, the sitemap and robots.txt. A demo fallback is included so the site builds without configuration.

---

## What’s included

### Pages and routes

| Route                     | Description                                             |
| ------------------------- | ------------------------------------------------------- |
| `/`                       | Redirects to the default locale (`/en`)                 |
| `/en`, `/ar`              | Full one-page home experience                           |
| `/en/services/[slug]`     | English treatment detail page                           |
| `/ar/services/[slug]`     | Arabic treatment detail page                            |
| `/sitemap.xml`            | Localized sitemap with all services                     |
| `/robots.txt`             | Search-engine directives                                |

There are 8 treatment pages per locale: cosmetic dentistry, veneers / Hollywood Smile, dental implants, orthodontics, teeth whitening, root canal therapy, dermatology and laser treatments.

### Key features

- **Sticky glass navigation** with a mobile menu, language switch and booking CTA
- **Editorial hero** with rating, review count, specialist trust markers and floating glass cards
- **Animated trust stats** using Framer Motion counters
- **8 treatment cards** and fully designed dynamic service detail pages
- **Why Crystal** dark editorial section with clinic photography and amenities
- **Before/after slider** with keyboard-accessible range control
- **Specialist profiles** with clearly labeled placeholder content
- **Patient review carousel** with Google rating card and accessible controls
- **Four-step booking flow**:
  - service → date → time → contact details
  - Saudi mobile-number validation and consent
  - localized date/time formats
  - success summary with a prefilled WhatsApp handoff
- **Live “Open now / Closed now” indicator** calculated in `Asia/Riyadh`, including the Friday closure
- **Contact section** with a custom illustrated Al Khobar map preview, directions link, payment/accessibility details and weekly hours
- **FAQ accordion** with insurance, comfort, whitening, veneer, laser and payment answers
- **Floating WhatsApp action** on tablet/desktop and a sticky Call / WhatsApp / Book bar on mobile
- **Full RTL** layout with mirrored spacing, navigation and directional icons
- **Localized SEO** with canonical URLs, hreflang, Open Graph, Twitter cards and JSON-LD
- **`Dentist` + `LocalBusiness` schema** with hours, rating, amenities and service catalog

---

## Project structure

```text
app/
  [locale]/
    layout.tsx                 Root locale layout, fonts, header/footer, JSON-LD
    page.tsx                   Home page and localized metadata
    services/[slug]/page.tsx   Dynamic treatment pages
  globals.css                  Design tokens, base styles, utilities, animations
  icon.svg                     Crystal favicon
  robots.ts / sitemap.ts       SEO routes
components/
  booking/                     Multi-step appointment form
  contact/                     Live hours + illustrated map
  layout/                      Header, footer, floating contact dock
  sections/                    Hero and all home/detail page sections
  ui/                          Logo, buttons, reveal, stars, counters, icons
data/
  site.ts                      Clinic contact details, hours, amenities, SEO URL
  services.ts                  Bilingual service content
  team.ts                      Sample specialist profiles
  testimonials.ts              Sample review content
lib/
  booking.ts                   Dates, time slots, phone cleanup
  dictionary.ts                Dictionary loading
  format.ts                    Riyadh time + localized date/time formatting
  hours.ts                     Live open/closed logic
  i18n.ts                      Locale helpers
  whatsapp.ts                  WhatsApp URL + interpolation helpers
messages/
  en.ts                        English UI copy
  ar.ts                        Arabic UI copy (typed against the English dictionary)
public/images/                 Placeholder photography and social image
scripts/generate-og.mjs        Regenerates the Open Graph image composition
```

### Where to edit content

| What                              | File                          |
| --------------------------------- | ----------------------------- |
| Phone, WhatsApp, address, hours   | `data/site.ts`                |
| Treatments, copy and imagery      | `data/services.ts`            |
| Doctors                           | `data/team.ts`                |
| Testimonials                      | `data/testimonials.ts`        |
| English interface copy            | `messages/en.ts`              |
| Arabic interface copy             | `messages/ar.ts`              |
| Brand colors, type scale, shadows | `app/globals.css`             |
| Logo artwork                      | `components/ui/Logo.tsx`      |
| Social links                      | `data/site.ts` → `social`     |

The Arabic dictionary is typed against `Dictionary` from `messages/en.ts`, so missing or misspelled keys are caught by TypeScript.

---

## The booking form

The booking flow is intentionally front-end only for this concept:

1. All steps are validated with React Hook Form + Zod.
2. Dates are generated for the next available clinic days, excluding Fridays.
3. Times respect the selected day’s closing time and allow a one-hour lead time for same-day requests.
4. On submit, the form shows a success screen and builds a localized WhatsApp message using `wa.me`.
5. Nothing is persisted or sent automatically. The patient must confirm in WhatsApp.

To make this production-ready, connect the final step to your booking system or CRM (for example via a server action or route handler), add server-side validation and rate limiting, and add a privacy policy link to the consent checkbox.

---

## Accessibility & performance

- Semantic landmarks and heading structure
- Keyboard-operable menu with focus management and Escape-to-close
- Visible focus rings, including the before/after range control
- Labeled form controls, fieldsets, error announcements and required states
- Alt text for meaningful imagery
- Screen-reader labels and live regions for changing hours/booking states
- Respects `prefers-reduced-motion`
- Local `next/font` loading, responsive `next/image` assets and lazy-loaded below-the-fold media
- Static generation for home pages and all 16 localized service pages

---

## Before going live

Replace the following placeholders before presenting this as the clinic’s live website:

- **Doctors:** names, portraits, roles, experience and credentials in `data/team.ts`
- **Reviews:** sample testimonials in `data/testimonials.ts` (the 4.1 / 711 figures come from the clinic’s public Google listing and should be rechecked)
- **Photography:** replace stock imagery in `public/images/` with approved clinic photography and a signed model release where required
- **Map:** the illustrated map is a designed placeholder; swap it for an embedded Google Map or Maps JavaScript API implementation if desired
- **Social links:** update `data/site.ts` → `social` with real profiles
- **Booking:** connect to a backend/CRM and remove the visible demo-only notes
- **Claims:** verify insurance wording, treatment descriptions and service claims with the clinic’s clinical team
- **Legal:** add privacy and cancellation policies
- **Domain:** set `NEXT_PUBLIC_SITE_URL`

---

## Credits

- Design and build concept: **Ethical Technology**
- Placeholder photography: Unsplash contributors
- Typefaces: Plus Jakarta Sans (English) and IBM Plex Sans Arabic (Arabic) via `next/font`
- Icons: Lucide

© 2026 Crystal Dental & Derma Clinics. Concept presentation.
