export type MetalPurity =
  | '18K_YELLOW_GOLD'
  | '22K_YELLOW_GOLD'
  | '18K_ROSE_GOLD'
  | '18K_WHITE_GOLD';

export type GemstoneType =
  | 'CEYLON_BLUE_SAPPHIRE'
  | 'PADPARADSCHA_SAPPHIRE'
  | 'PINK_SAPPHIRE'
  | 'YELLOW_SAPPHIRE'
  | 'CEYLON_RUBY'
  | 'EMERALD'
  | 'MULTI_GEM_SIGNATURE';

export type JewelleryCollection =
  | 'SIGNATURE_FLORAL'
  | 'ROYAL_CEYLON'
  | 'BRIDAL_HERITAGE'
  | 'RATNAPURA_VAULT'
  | 'EVERYDAY_FINE';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CRAFTING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentMethod =
  | 'PAYHERE_CARD'
  | 'KOKO_INSTALLMENTS'
  | 'BANK_TRANSFER'
  | 'CASH_ON_DELIVERY';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface GemstoneSpec {
  id: string;
  gemstoneType: GemstoneType;
  origin: string;
  caratWeight: number;
  cut: string;
  clarity: string;
  treatment: string;
  certificationLab: string;
  certificateNumber: string;
  dimensionsMm?: string;
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  priceLkr: number;
  compareAtPriceLkr?: number;
  stockCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  categoryId: string;
  categorySlug: string;
  collection: JewelleryCollection;
  metalPurity: MetalPurity;
  goldWeightGrams: number;
  availableSizes: string[];
  defaultSize: string;
  images: ProductImage[];
  gemstoneSpecs: GemstoneSpec[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: string;
  engravingNote?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  district: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  sku: string;
  title: string;
  priceLkr: number;
  quantity: number;
  selectedSize: string;
  engravingNote?: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotalLkr: number;
  shippingFeeLkr: number;
  giftWrapping: boolean;
  giftMessage?: string;
  totalLkr: number;
  createdAt: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface ProductFilterParams {
  categorySlug?: string;
  collection?: JewelleryCollection;
  gemstoneType?: GemstoneType;
  metalPurity?: MetalPurity;
  minPriceLkr?: number;
  maxPriceLkr?: number;
  inStockOnly?: boolean;
  search?: string;
  sortBy?: SortOption;
}

export interface CreateProductDTO {
  sku: string;
  title: string;
  subtitle: string;
  description: string;
  priceLkr: number;
  compareAtPriceLkr?: number;
  stockCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  categoryId: string;
  categorySlug: string;
  collection: JewelleryCollection;
  metalPurity: MetalPurity;
  goldWeightGrams: number;
  availableSizes: string[];
  defaultSize: string;
  images: Omit<ProductImage, 'id'>[];
  gemstoneSpecs: Omit<GemstoneSpec, 'id'>[];
}

export type UpdateProductDTO = Partial<CreateProductDTO>;

export interface CreateOrderDTO {
  paymentMethod: PaymentMethod;
  shippingAddress: ShippingAddress;
  items: {
    productId: string;
    quantity: number;
    selectedSize: string;
    engravingNote?: string;
  }[];
  giftWrapping: boolean;
  giftMessage?: string;
}

export type ContactSubject =
  | 'Custom Jewellery Design'
  | 'Bridal Consultation'
  | 'Natural Gemstone Inquiry'
  | 'Order Support'
  | 'General Inquiry';

export interface CreateContactInquiryDTO {
  fullName: string;
  phone: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export interface ContactInquiry extends CreateContactInquiryDTO {
  id: string;
  referenceNumber: string;
  status: 'NEW' | 'RESPONDED' | 'CLOSED';
  createdAt: string;
}

