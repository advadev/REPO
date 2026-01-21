/**
 * Menu Service
 * Handles menu items API calls (simplified - no categories)
 */

import { api } from '../api';
import type { MenuItem, MenuItemFormData, Facility } from '@/types';

// Response type for facility menu endpoint
interface FacilityMenuResponse {
  count: number;
  facility: {
    _id: string;
    name: { en: string; ar: string };
    slug: string;
    type: string;
    description: { en: string; ar: string };
    thumbnail: string;
    images: string[];
    operatingHours?: Record<string, { open: string; close: string; closed: boolean }>;
    contactInfo?: { phone?: string; email?: string };
  };
  data: MenuItem[];
}

export const menuService = {
  // Menu Items
  items: {
    /**
     * Get all menu items with optional facility filter
     */
    async getAll(facilityId?: string): Promise<MenuItem[]> {
      const queryParams: Record<string, string> = {};

      if (facilityId) {
        queryParams.facility = facilityId;
      }

      return api.get<MenuItem[]>('/menu-items', queryParams);
    },

    /**
     * Get menu items by facility slug (public endpoint)
     */
    async getByFacilitySlug(slug: string): Promise<FacilityMenuResponse> {
      return api.get<FacilityMenuResponse>(`/menu-items/facility/${slug}`);
    },

    /**
     * Get item by ID
     */
    async getById(id: string): Promise<MenuItem> {
      return api.get<MenuItem>(`/menu-items/${id}`);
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
    async update(id: string, data: Partial<MenuItemFormData>): Promise<MenuItem> {
      return api.put<MenuItem>(`/menu-items/${id}`, data);
    },

    /**
     * Delete item (admin only)
     */
    async delete(id: string): Promise<object> {
      return api.delete(`/menu-items/${id}`);
    },
  },
};
