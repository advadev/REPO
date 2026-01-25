/**
 * Facility Service
 * Handles all facility-related API calls
 */

import { api } from '../api';
import type { Facility, FacilityFormData, FacilityType } from '@/types';

export const facilityService = {
  /**
   * Get all facilities with optional filtering
   */
  async getAll(params?: {
    type?: FacilityType;
    search?: string;
    isActive?: boolean | 'all';
  }): Promise<Facility[]> {
    const queryParams: Record<string, string> = {};

    if (params?.type) {
      queryParams.type = params.type;
    }
    if (params?.search) {
      queryParams.search = params.search;
    }
    // For admin, pass isActive=all to get all facilities
    if (params?.isActive === 'all') {
      queryParams.isActive = 'all';
    } else if (params?.isActive !== undefined) {
      queryParams.isActive = String(params.isActive);
    }

    return api.get<Facility[]>('/facilities', queryParams);
  },

  /**
   * Get facility by ID or slug
   */
  async getById(idOrSlug: string): Promise<Facility> {
    return api.get<Facility>(`/facilities/${idOrSlug}`);
  },

  /**
   * Create new facility (admin only)
   */
  async create(data: FacilityFormData): Promise<Facility> {
    return api.post<Facility>('/facilities', data);
  },

  /**
   * Update facility (admin/staff)
   */
  async update(id: string, data: Partial<FacilityFormData>): Promise<Facility> {
    return api.put<Facility>(`/facilities/${id}`, data);
  },

  /**
   * Delete facility (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/facilities/${id}`);
  },
};
