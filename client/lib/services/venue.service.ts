/**
 * Venue Service
 * Handles venue-related API calls
 */

import { api } from '../api';
import type { Venue, VenueFormData } from '@/types';

export const venueService = {
  /**
   * Get all venues
   */
  async getAll(): Promise<Venue[]> {
    return api.get<Venue[]>('/venues');
  },

  /**
   * Get venue by ID or slug
   */
  async getById(idOrSlug: string): Promise<Venue> {
    return api.get<Venue>(`/venues/${idOrSlug}`);
  },

  /**
   * Create new venue (admin only)
   */
  async create(data: VenueFormData): Promise<Venue> {
    return api.post<Venue>('/venues', data);
  },

  /**
   * Update venue (admin only)
   */
  async update(id: string, data: Partial<VenueFormData>): Promise<Venue> {
    return api.put<Venue>(`/venues/${id}`, data);
  },

  /**
   * Delete venue (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/venues/${id}`);
  },
};
