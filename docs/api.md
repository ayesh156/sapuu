# Service Layer & API Contracts

All services switch seamlessly between `localStorage` (`VITE_DEMO_MODE=true`) and REST endpoints under `VITE_API_BASE_URL` (`VITE_DEMO_MODE=false`).

## Endpoints

### Categories (`src/services/categoryService.ts`)

- `GET /api/categories` — Lists all jewellery categories ordered by `displayOrder`.
- `GET /api/categories/:slug` — Retrieves a single category by slug.

### Products (`src/services/productService.ts`)

- `GET /api/products` — Supports query filters: `categorySlug`, `collection`, `gemstoneType`, `metalPurity`, `minPriceLkr`, `maxPriceLkr`, `inStockOnly`, `search`, `sortBy`.
- `GET /api/products/:slug` — Fetches full product details including `images` and `gemstoneSpecs`.
- `POST /api/products`, `PATCH /api/products/:id`, `DELETE /api/products/:id` — Reserved in `productService` for authenticated Phase 2 backend administration.

### Orders (`src/services/orderService.ts`)

- `POST /api/orders` — Persists a customer order (`CreateOrderDTO`) and returns an `Order` with generated `orderNumber` (`SPU-YYYY-XXXX`).
- `GET /api/orders` — Retrieves placed orders.

### Contact Inquiries (`src/services/contactService.ts`)

- `POST /api/contact` — Submits a customer inquiry from `/contact` (`CreateContactInquiryDTO`):

```json
{
  "fullName": "Nadeesha Perera",
  "phone": "+94 77 040 0789",
  "email": "nadeesha@example.com",
  "subject": "Custom Jewellery Design",
  "message": "Looking for an unheated Ceylon blue sapphire ring."
}
```

- **Demo Mode Response (`VITE_DEMO_MODE=true`):** Saves to `localStorage` (`sapuu_demo_contact_inquiries_v1`) and returns `{ id, referenceNumber: "INQ-YYYY-XXXX", status: "NEW", createdAt, ... }`.
- **API Mode (`VITE_DEMO_MODE=false`):** Sends `POST ${VITE_API_BASE_URL}/contact`.
