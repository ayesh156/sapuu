# Prisma Database Structure & Non-Destructive Deployment

This frontend repository uses TypeScript interfaces (`src/types/jewellery.ts`) aligned 1:1 with the Phase 2 **Node.js + Express + Prisma ORM + MySQL** backend schema.

## Safe, Additive Prisma Schema Snippet (Phase 2 Backend)

> [!IMPORTANT]
> When merging the `ContactInquiry` model into your backend `prisma/schema.prisma`, follow these zero-data-loss rules:
> 1. Never drop, rename, or alter the type of any existing model, column, or relation.
> 2. Every new column on an existing model must be nullable (`?`) or declare an explicit `@default(...)`.
> 3. New models use safe defaults (`@default(cuid())`, `@default("NEW")`, `@default(now())`, `@updatedAt`).

```prisma
// Additive Contact Us model — safe for `npx prisma db push` on live MySQL
model ContactInquiry {
  id              String   @id @default(cuid())
  referenceNumber String   @unique
  fullName        String
  phone           String
  email           String
  subject         String   @default("General Inquiry")
  message         String   @db.Text
  status          String   @default("NEW")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@index([status, createdAt])
}
```

## Core Storefront Models Reference

- `Category` (`id`, `name`, `slug`, `description`, `imageUrl`, `displayOrder`)
- `Product` (`id`, `sku`, `title`, `slug`, `subtitle`, `description`, `priceLkr`, `compareAtPriceLkr`, `stockCount`, `isFeatured`, `isBestSeller`, `isNewArrival`, `categoryId`, `collection`, `metalPurity`, `goldWeightGrams`, `availableSizes`, `defaultSize`)
- `ProductImage` (`id`, `productId`, `url`, `alt`, `isPrimary`, `sortOrder`)
- `GemstoneSpec` (`id`, `productId`, `gemstoneType`, `origin`, `caratWeight`, `cut`, `clarity`, `treatment`, `certificationLab`, `certificateNumber`, `dimensionsMm`)
- `Order` & `OrderItem` (`orderNumber`, `status`, `paymentMethod`, `shippingAddress`, `subtotalLkr`, `shippingFeeLkr`, `giftWrapping`, `giftMessage`, `totalLkr`)
- `ContactInquiry` (additive model above for `/contact`)

## Safe `prisma db push` Procedure

```bash
# 1. Validate schema syntax and relations
npx prisma validate

# 2. Push additive changes to MySQL (verify zero destructive warnings)
npx prisma db push

# 3. Regenerate Prisma Client
npx prisma generate
```
