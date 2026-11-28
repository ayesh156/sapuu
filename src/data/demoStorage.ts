import type { Category, Order, Product } from '../types/jewellery';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './mockData';

const STORAGE_KEYS = {
  PRODUCTS: 'sapuu_demo_products_v1',
  CATEGORIES: 'sapuu_demo_categories_v1',
  ORDERS: 'sapuu_demo_orders_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted private browsing modes
  }
}

export const demoStorage = {
  getProducts(): Product[] {
    return safeRead<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },

  saveProducts(products: Product[]): void {
    safeWrite(STORAGE_KEYS.PRODUCTS, products);
  },

  getCategories(): Category[] {
    return safeRead<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  },

  saveCategories(categories: Category[]): void {
    safeWrite(STORAGE_KEYS.CATEGORIES, categories);
  },

  getOrders(): Order[] {
    return safeRead<Order[]>(STORAGE_KEYS.ORDERS, []);
  },

  saveOrders(orders: Order[]): void {
    safeWrite(STORAGE_KEYS.ORDERS, orders);
  },

  resetToDefaultMockData(): { products: Product[]; categories: Category[] } {
    safeWrite(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    safeWrite(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    return {
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
    };
  },

  exportMockDataJson(): string {
    const payload = {
      exportedAt: new Date().toISOString(),
      categories: this.getCategories(),
      products: this.getProducts(),
      orders: this.getOrders(),
    };
    return JSON.stringify(payload, null, 2);
  },
};
