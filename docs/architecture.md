# Architecture Overview

## Frontend Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v3 with custom luxury tokens (`#FFFDFB`, `#FAF3EE`, `#FBE9E2`, `#B88A3B`, `#2C221E`)
- **Motion:** `framer-motion` (`ease: [0.22, 1, 0.36, 1]`)
- **Routing:** `react-router-dom` v7 (`BrowserRouter` + `vercel.json` SPA rewrite)

## Storefront Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Editorial Hero, Categories, Signature Floral, Best Sellers, Trust Pillars, Heritage, Lookbook |
| `/shop` | `ShopPage` | Filterable catalogue (Category, Gemstone, Metal, Price, In-Stock, Search, Sort) |
| `/product/:slug` | `ProductDetailPage` | Interactive gallery zoom, Gemological Dossier, Size Guide, WhatsApp Concierge |
| `/about` | `AboutPage` | Editorial story of Onelka Jewellery Designs, Makandura heritage, 4 trust pillars |
| `/contact` | `ContactPage` | Direct showroom contact cards, validated inquiry form, interactive Google Map |
| `/checkout` | `CheckoutPage` | Sri Lanka shipping form, PayHere / Koko 3× / Bank Transfer / COD, Order Confirmation |
| `/wishlist` | `WishlistPage` | Saved pieces with quick Move to Cart & Remove actions |

## Dual-Mode Service Layer

All data mutations and queries flow through `src/services/*`:

- **`VITE_DEMO_MODE=true` (Default Vercel Demo):** Reads/writes structured mock data and user submissions (`orders`, `contact inquiries`) to `localStorage`.
- **`VITE_DEMO_MODE=false` (Phase 2 Production API):** Delegates directly to `src/services/apiClient.ts` targeting `VITE_API_BASE_URL` (Node.js + Express + Prisma ORM + MySQL) with zero UI changes.

## Centralized Business Configuration

`src/config/siteConfig.ts` and `src/config/env.ts` provide a single source of truth for showroom address, `tel:` / `mailto:` / WhatsApp URLs, currency exchange rate, and Google Maps embed/directions URLs.
