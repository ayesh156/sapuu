# Project Structure

```text
sapuu/
├── public/
│   └── logo-sapuu.png             # Brand floral crest logo
├── docs/                          # Architecture, structure, API & Prisma schema docs
├── src/
│   ├── components/
│   │   ├── brand/
│   │   │   ├── FiligreeDivider.tsx # 6-color marquise gemstone floral SVG divider
│   │   │   └── SapuuLogoLockup.tsx # Crisp header/footer wordmark + emblem
│   │   ├── common/
│   │   │   └── LuxuryImage.tsx     # Lazy image loader with bespoke SVG fallback
│   │   ├── layout/
│   │   │   ├── CartDrawer.tsx      # Slide-over shopping bag + gift wrapping
│   │   │   ├── Footer.tsx          # Compact 4-column luxury footer
│   │   │   ├── Header.tsx          # Sticky header + Mobile left navigation drawer
│   │   │   └── SearchModal.tsx     # Instant search by title, gem, or SKU
│   │   └── product/
│   │       ├── ProductCard.tsx     # Hover image swap, Quick View, Wishlist toggle
│   │       ├── QuickViewModal.tsx  # Quick add & WhatsApp concierge modal
│   │       └── SizeGuideModal.tsx  # Ring & chain conversion chart modal
│   │   └── ui/
│   │       ├── command.tsx         # Styled cmdk command palette primitives
│   │       ├── popover.tsx         # Portal-rendered Radix Popover wrapper
│   │       └── searchable-select.tsx # Luxury SearchableSelect Combobox
│   ├── lib/
│   │   └── utils.ts                # Tailwind class merge helper (cn)
│   ├── config/
│   │   ├── env.ts                  # Typed environment variables
│   │   └── siteConfig.ts           # Centralized Onelka Jewellery / Makandura details
│   ├── context/
│   │   ├── CartContext.tsx
│   │   ├── CurrencyContext.tsx     # LKR <-> USD toggle
│   │   └── WishlistContext.tsx
│   ├── data/
│   │   ├── demoStorage.ts          # localStorage wrapper for demo mode
│   │   └── mockData.ts             # 6 categories + 12 Sri Lankan jewellery items
│   ├── pages/
│   │   ├── AboutPage.tsx           # /about
│   │   ├── CheckoutPage.tsx        # /checkout
│   │   ├── ContactPage.tsx         # /contact (form + Google Map)
│   │   ├── HomePage.tsx            # /
│   │   ├── ProductDetailPage.tsx   # /product/:slug
│   │   ├── ShopPage.tsx            # /shop
│   │   └── WishlistPage.tsx        # /wishlist
│   ├── services/
│   │   ├── apiClient.ts
│   │   ├── categoryService.ts
│   │   ├── contactService.ts       # Contact Us inquiry submission service
│   │   ├── orderService.ts
│   │   └── productService.ts
│   ├── types/
│   │   └── jewellery.ts            # TypeScript models aligned with Prisma schema
│   ├── utils/
│   │   └── formatters.ts           # Currency formatting, labels, WhatsApp builder
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── tailwind.config.js
└── vercel.json
```
