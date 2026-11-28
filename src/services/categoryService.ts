import { env } from '../config/env';
import { demoStorage } from '../data/demoStorage';
import type { Category } from '../types/jewellery';
import { apiClient } from './apiClient';

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    if (!env.demoMode) {
      return apiClient.get<Category[]>('/categories');
    }
    return [...demoStorage.getCategories()].sort(
      (a, b) => a.displayOrder - b.displayOrder
    );
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    if (!env.demoMode) {
      return apiClient.get<Category>(`/categories/${slug}`);
    }
    return (
      demoStorage.getCategories().find((cat) => cat.slug === slug) ?? null
    );
  },
};
