/**
 * Event Service
 * Handles all event-related API calls
 */

import { api } from '../api';
import type { Event, EventFormData, EventCategory } from '@/types';

export const eventService = {
  /**
   * Get all events with optional filtering
   */
  async getAll(params?: {
    category?: EventCategory;
    upcoming?: boolean;
  }): Promise<Event[]> {
    const queryParams: Record<string, string> = {};

    if (params?.category) {
      queryParams.category = params.category;
    }
    if (params?.upcoming !== undefined) {
      queryParams.upcoming = params.upcoming.toString();
    }

    return api.get<Event[]>('/events', queryParams);
  },

  /**
   * Get event by ID or slug
   */
  async getById(idOrSlug: string): Promise<Event> {
    return api.get<Event>(`/events/${idOrSlug}`);
  },

  /**
   * Create new event (admin only)
   */
  async create(data: EventFormData): Promise<Event> {
    return api.post<Event>('/events', data);
  },

  /**
   * Update event (admin only)
   */
  async update(id: string, data: Partial<EventFormData>): Promise<Event> {
    return api.put<Event>(`/events/${id}`, data);
  },

  /**
   * Delete event (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/events/${id}`);
  },
};
