import { env } from '../config/env';
import { demoStorage } from '../data/demoStorage';
import type {
  CreateProductDTO,
  Product,
  ProductFilterParams,
  UpdateProductDTO,
} from '../types/jewellery';
import { slugify } from '../utils/formatters';
import { apiClient } from './apiClient';

function applyProductFilters(
  products: Product[],
  filters: ProductFilterParams = {}
): Product[] {
  let result = [...products];

  if (filters.categorySlug) {
    result = result.filter((p) => p.categorySlug === filters.categorySlug);
  }
  if (filters.collection) {
    result = result.filter((p) => p.collection === filters.collection);
  }
  if (filters.gemstoneType) {
    result = result.filter((p) =>
      p.gemstoneSpecs.some((spec) => spec.gemstoneType === filters.gemstoneType)
    );
  }
  if (filters.metalPurity) {
    result = result.filter((p) => p.metalPurity === filters.metalPurity);
  }
  if (typeof filters.minPriceLkr === 'number') {
    result = result.filter((p) => p.priceLkr >= filters.minPriceLkr!);
  }
  if (typeof filters.maxPriceLkr === 'number') {
    result = result.filter((p) => p.priceLkr <= filters.maxPriceLkr!);
  }
  if (filters.inStockOnly) {
    result = result.filter((p) => p.stockCount > 0);
  }
  if (filters.search && filters.search.trim().length > 0) {
    const query = filters.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.gemstoneSpecs.some(
          (g) =>
            g.gemstoneType.toLowerCase().includes(query) ||
            g.origin.toLowerCase().includes(query) ||
            g.certificateNumber.toLowerCase().includes(query)
        )
    );
  }

  switch (filters.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.priceLkr - b.priceLkr);
      break;
    case 'price-desc':
      result.sort((a, b) => b.priceLkr - a.priceLkr);
      break;
    case 'newest':
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case 'featured':
    default:
      result.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
        return 0;
      });
      break;
  }

  return result;
}

export const productService = {
  async getProducts(filters?: ProductFilterParams): Promise<Product[]> {
    if (!env.demoMode) {
      const params = new URLSearchParams();
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== '') {
            params.set(key, String(value));
          }
        });
      }
      const query = params.toString();
      return apiClient.get<Product[]>(
        `/products${query ? `?${query}` : ''}`
      );
    }

    const products = demoStorage.getProducts();
    return applyProductFilters(products, filters);
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    if (!env.demoMode) {
      return apiClient.get<Product>(`/products/${slug}`);
    }
    return demoStorage.getProducts().find((p) => p.slug === slug) ?? null;
  },

  async createProduct(dto: CreateProductDTO): Promise<Product> {
    if (!env.demoMode) {
      return apiClient.post<Product>('/products', dto);
    }

    const products = demoStorage.getProducts();
    const now = new Date().toISOString();
    const id = `prod-${Date.now()}`;
    const baseSlug = slugify(dto.title);
    const uniqueSlug = products.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const created: Product = {
      ...dto,
      id,
      slug: uniqueSlug,
      images: dto.images.map((img, idx) => ({
        ...img,
        id: `img-${id}-${idx + 1}`,
      })),
      gemstoneSpecs: dto.gemstoneSpecs.map((spec, idx) => ({
        ...spec,
        id: `spec-${id}-${idx + 1}`,
      })),
      createdAt: now,
      updatedAt: now,
    };

    demoStorage.saveProducts([created, ...products]);
    return created;
  },

  async updateProduct(id: string, dto: UpdateProductDTO): Promise<Product> {
    if (!env.demoMode) {
      return apiClient.patch<Product>(`/products/${id}`, dto);
    }

    const products = demoStorage.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Product ${id} not found`);
    }

    const existing = products[index];
    const updated: Product = {
      ...existing,
      ...dto,
      slug: dto.title ? slugify(dto.title) : existing.slug,
      images: dto.images
        ? dto.images.map((img, idx) => ({
            ...img,
            id: `img-${id}-${idx + 1}`,
          }))
        : existing.images,
      gemstoneSpecs: dto.gemstoneSpecs
        ? dto.gemstoneSpecs.map((spec, idx) => ({
            ...spec,
            id: `spec-${id}-${idx + 1}`,
          }))
        : existing.gemstoneSpecs,
      updatedAt: new Date().toISOString(),
    };

    const next = [...products];
    next[index] = updated;
    demoStorage.saveProducts(next);
    return updated;
  },

  async deleteProduct(id: string): Promise<void> {
    if (!env.demoMode) {
      await apiClient.delete(`/products/${id}`);
      return;
    }

    const next = demoStorage.getProducts().filter((p) => p.id !== id);
    demoStorage.saveProducts(next);
  },
};
