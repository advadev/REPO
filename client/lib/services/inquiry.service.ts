/**
 * Inquiry Service
 * Handles contact form submissions and inquiries
 */

import { api } from '../api';
import type { Inquiry, InquiryFormData } from '@/types';

export const inquiryService = {
  /**
   * Submit new inquiry (public)
   */
  async submit(data: InquiryFormData): Promise<Inquiry> {
    return api.post<Inquiry>('/inquiries', data);
  },

  /**
   * Get all inquiries (admin only)
   */
  async getAll(): Promise<Inquiry[]> {
    return api.get<Inquiry[]>('/inquiries');
  },

  /**
   * Get inquiry by ID (admin only, marks as read)
   */
  async getById(id: string): Promise<Inquiry> {
    return api.get<Inquiry>(`/inquiries/${id}`);
  },

  /**
   * Delete inquiry (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/inquiries/${id}`);
  },
};
