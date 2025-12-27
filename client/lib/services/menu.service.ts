/**
 * Menu Service
 * Handles menu categories and items API calls
 */

import { api } from '../api';
import type {
  MenuCategory,
  MenuItem,
  MenuCategoryFormData,
  MenuItemFormData,
} from '@/types';

export const menuService = {
  // Menu Categories
  categories: {
    /**
     * Get all menu categories
     */
    async getAll(): Promise<MenuCategory[]> {
      return api.get<MenuCategory[]>('/menu-categories');
    },

    /**
     * Get category by ID or slug (includes items)
     */
    async getById(idOrSlug: string): Promise<MenuCategory> {
      return api.get<MenuCategory>(`/menu-categories/${idOrSlug}`);
    },

    /**
     * Create new category (admin only)
     */
    async create(data: MenuCategoryFormData): Promise<MenuCategory> {
      return api.post<MenuCategory>('/menu-categories', data);
    },

    /**
     * Update category (admin only)
     */
    async update(
      id: string,
      data: Partial<MenuCategoryFormData>
    ): Promise<MenuCategory> {
      return api.put<MenuCategory>(`/menu-categories/${id}`, data);
    },

    /**
     * Delete category (admin only)
     */
    async delete(id: string): Promise<{}> {
      return api.delete(`/menu-categories/${id}`);
    },
  },

  // Menu Items
  items: {
    /**
     * Get all menu items with optional category filter
     */
    async getAll(categoryId?: string): Promise<MenuItem[]> {
      const queryParams: Record<string, string> = {};

      if (categoryId) {
        queryParams.category = categoryId;
      }

      return api.get<MenuItem[]>('/menu-items', queryParams);
    },

    /**
     * Get item by ID or slug
     */
    async getById(idOrSlug: string): Promise<MenuItem> {
      return api.get<MenuItem>(`/menu-items/${idOrSlug}`);
    },

    /**
     * Create new item (admin only)
     */
    async create(data: MenuItemFormData): Promise<MenuItem> {
      return api.post<MenuItem>('/menu-items', data);
    },

    /**
     * Update item (admin only)
     */
    async update(
      id: string,
      data: Partial<MenuItemFormData>
    ): Promise<MenuItem> {
      return api.put<MenuItem>(`/menu-items/${id}`, data);
    },

    /**
     * Delete item (admin only)
     */
    async delete(id: string): Promise<{}> {
      return api.delete(`/menu-items/${id}`);
    },
  },
};
