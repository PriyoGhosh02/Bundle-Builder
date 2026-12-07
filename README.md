# Home Bundle Builder

An interactive, responsive security system bundle builder built with React, TypeScript, Vite, Tailwind CSS v4, and Lucide React.

**Live Demo:** https://bundle-builder-tan.vercel.app/

## Tech Stack

- **React 19** + **TypeScript** (`strict: true`)
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Oxlint**

## Key Decisions

- **Synchronized Builder & Review State:** `BundleProvider` (`src/context/BundleContext.tsx`) and `useBundle` (`src/hooks/useBundle.ts`) manage accordion step state, product quantities, color variants, and monitoring plan selection so changes in either the step cards or the review panel update totals immediately.
- **Responsive Layout Strategy:**
  - **Desktop (`lg+`):** Two-column layout with the 4-step builder on the left and a sticky `Review` sidebar on the right.
  - **Tablet (`md`):** Builder on top with a two-column `Review` summary panel below.
  - **Mobile (`< md`):** Stacked single-column flow with a mobile header (`Let's get started!`) and full-width `Review` summary below.
- **Bundled Static Assets:** Product, variant, and guarantee seal images are stored in `src/assets/` and imported as ES modules in `src/data/bundleData.ts` and `src/components/review/ReviewPanel.tsx` so Vite hashes and bundles them reliably.

## Tradeoffs & Unfinished Items

- **Font Fallback (`Gilroy-Medium`):** `Gilroy-Medium` is set as the primary font in `src/index.css`, with `Poppins` (Google Fonts) as the web fallback because commercial `Gilroy` `.woff2` font files are not bundled in the repository.
- **Static Data & Simulated Actions:** Product catalog and plan options are defined locally in `src/data/bundleData.ts` without a backend API. `Checkout` and `Save my system for later` display an in-app status confirmation instead of integrating with a cart/checkout or persistence endpoint.
- **Simplified Pricing & Financing Math:** Multi-unit bundle pricing for `Wyze Cam Pan v3` (`quantity >= 2`) and the `as low as .../mo` estimate (`src/utils/pricing.ts`) use fixed client-side calculations rather than a live pricing/financing service.
- **No Automated Tests:** Verified with `tsc -b`, `vite build`, and `oxlint`; unit and end-to-end tests (e.g., Vitest / Playwright) were not added.

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start local development server
- `npm run build` — Type-check (`tsc -b`) and build for production (`vite build`)
- `npm run lint` — Run `oxlint`
