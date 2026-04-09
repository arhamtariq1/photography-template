# 9th Template — Photography Studio Landing

A single-page marketing site for a photography studio: warm “luxury editorial” palette (cream, gold accent, serif display type), motion-enhanced sections, and a contact form validated with Zod.

## Tech Stack

- **Next.js** 13 (App Router) with **`output: 'export'`** — static build output in `dist/`
- **TypeScript**
- **Tailwind CSS** + shadcn-style **`components/ui`**
- **Framer Motion** — header, reveals, hero/section motion
- **react-hook-form** + **Zod** (`@hookform/resolvers`) — contact form
- **Embla Carousel** — gallery
- **Lucide React** — icons

## Page Structure

| Section | Notes |
|--------|--------|
| **Site header** | Fixed nav, transparent → solid on scroll; anchor links |
| **Photography hero** | Dark strip: headline, CTAs, infinite **marquee** of portfolio frames (`components/ui/marquee.tsx`), testimonial |
| **About** | Studio story + imagery |
| **Gallery** | Carousel of curated shots |
| **Spotlight / Collections** | **`CreditCardHero`** (`components/ui/credit-card-hero.tsx`) — 3D-tilt panel with floating “session” preview cards; photography copy, CTA scrolls to `#contact` |
| **Clients** | Testimonials |
| **FAQ** | Accordion |
| **Contact** | Compact two-column: quote card, studio image strip, contact channels, enquiry form |
| **Footer** | Links and brand |

## Project Layout

- `app/page.tsx` — renders `PhotographyLanding`
- `app/globals.css` — theme variables (`--lux-*`), base styles, **marquee** keyframes (`.marquee-track`, `.marquee-group`)
- `components/photography/*` — landing sections, header, footer
- `components/ui/*` — shared primitives (button, input, **marquee**, **credit-card-hero**, etc.)
- `lib/photography-constants.ts` — Unsplash URLs, marquee frames, testimonials, FAQ, studio contact defaults
- `lib/contact-schema.ts` — Zod schema for the form

## Getting Started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (often `http://localhost:3000`).

**Production static export:**

```bash
npm run build
```

Static files are emitted under **`dist/`** (see `next.config.js`).

## Configuration Notes

- **`images.unsplash.com`** is allowed in `next.config.js`; images use **`unoptimized: true`** for static export compatibility.
- Replace copy, `CONTACT_STUDIO`, and image URLs in **`lib/photography-constants.ts`** for your real studio.
- For **Vercel** or similar, either deploy the `dist` output as static files or point the project at this folder and align settings with a static Next export (no Node server required).

## Conclusion

This template is a polished starting point for wedding, portrait, or commercial photographers: modular sections, reusable UI pieces, and content centralized in `lib/photography-constants.ts` so you can swap branding, imagery, and form behavior without restructuring the app.
