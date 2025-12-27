/**
 * User Service
 * Handles user management (admin only)
 */

import { api } from '../api';
import type { User, UserFormData } from '@/types';

export const userService = {
  /**
   * Get all users (admin only)
   */
  async getAll(): Promise<User[]> {
    return api.get<User[]>('/users');
  },

  /**
   * Get user by ID (admin only)
   */
  async getById(id: string): Promise<User> {
    return api.get<User>(`/users/${id}`);
  },

  /**
   * Create new user (admin only)
   */
  async create(data: UserFormData): Promise<User> {
    return api.post<User>('/users', data);
  },

  /**
   * Update user (admin only)
   */
  async update(
    id: string,
    data: Partial<Omit<UserFormData, 'password'>>
  ): Promise<User> {
    return api.put<User>(`/users/${id}`, data);
  },

  /**
   * Delete user (admin only)
   */
  async delete(id: string): Promise<{}> {
    return api.delete(`/users/${id}`);
  },
};
