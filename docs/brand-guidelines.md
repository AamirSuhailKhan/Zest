# Zest Brand Guidelines (Provisional Identity)

> *Note: "Zest" branding and visual identity are established provisionally for product transformation. Formal trademark, corporate registration, and domain availability clearance have not been completed.*

## 1. Brand Personality
- **Intelligent** — clarifies busy customer conversations without complex dashboards.
- **Approachable** — built for Indian SMB teams, real-estate agents, coaching counsellors, agencies, and retailers.
- **Energetic & Crisp** — warm citrus energy balanced against calm editorial neutrality.
- **Truthful** — transparent pricing, clear WhatsApp rules, zero fabricated metrics.

## 2. Original Logo System (`src/components/brand/zest-logo.tsx`)
Zest's symbol (**The Zest Nexus**) pairs two dynamic geometric conversational arcs curving into a crisp diagonal spark (forming an abstract **Z** momentum vector) — deliberately avoiding green chat bubbles or Meta/WhatsApp phone icons.

Supported exports in `ZestLogo`:
- `mark` (Standalone geometric symbol — SVG)
- `wordmark` (Primary `Bricolage Grotesque` Zest wordmark)
- `horizontal` (Symbol + wordmark side-by-side)
- `compact` (Navbar/rail scale lockup)
- `mono` (Single-ink print/monochrome lockup)
- Automatic light-mode & dark-mode surface adaptation + matching favicon (`src/app/icon.tsx`) and Open Graph social card (`src/app/opengraph-image.tsx`).

## 3. Brand Naming & Upstream Attribution
- Customer-facing branding reads centrally from `BRAND` in `src/lib/brand.ts` (`name: "Zest"`, `tagline`, `titleTemplate: "%s — Zest"`).
- Internal HTTP webhook headers (`X-Wacrm-Signature`) and existing API token format (`wacrm_live_`) remain untouched strictly for backward API integration compatibility and schema stability.
- Upstream MIT License (`LICENSE`, `Copyright (c) 2026 Arnas Donauskas`) is preserved intact.
