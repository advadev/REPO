/**
 * Subscription Service
 * Handles newsletter subscription management
 */

import { api } from '../api';
import type { Subscription, SubscriptionFormData } from '@/types';

export const subscriptionService = {
  /**
   * Subscribe to newsletter (public)
   */
  async subscribe(data: SubscriptionFormData): Promise<Subscription> {
    return api.post<Subscription>('/subscriptions/subscribe', data);
  },

  /**
   * Unsubscribe from newsletter (public)
   */
  async unsubscribe(data: SubscriptionFormData): Promise<{}> {
    return api.post('/subscriptions/unsubscribe', data);
  },

  /**
   * Get all subscriptions (admin only)
   */
  async getAll(activeOnly?: boolean): Promise<Subscription[]> {
    const queryParams: Record<string, string> = {};

    if (activeOnly !== undefined) {
      queryParams.active = activeOnly.toString();
    }

    return api.get<Subscription[]>('/subscriptions', queryParams);
  },

  /**
   * Delete subscription (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/subscriptions/${id}`);
  },
};
