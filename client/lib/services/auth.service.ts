/**
 * Authentication Service
 * Handles user authentication, login, logout, and profile management
 */

import { api } from '../api';
import type {
  AuthResponse,
  User,
  LoginFormData,
  UpdateProfileFormData,
  ChangePasswordFormData,
} from '@/types';

export const authService = {
  /**
   * Login with email and password
   */
  async login(credentials: LoginFormData): Promise<AuthResponse> {
    const data = await api.post<AuthResponse>('/auth/login', credentials);

    // Store access token in localStorage
    if (data?.accessToken) {
      localStorage.setItem('accessToken', data.accessToken);
    }

    return data;
  },

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout', {});
    } finally {
      // Always clear local storage, even if API call fails
      localStorage.removeItem('accessToken');
    }
  },

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    return api.get<User>('/auth/me');
  },

  /**
   * Update current user's profile
   */
  async updateProfile(data: UpdateProfileFormData): Promise<User> {
    return api.put<User>('/auth/update-profile', data);
  },

  /**
   * Change current user's password
   */
  async changePassword(data: ChangePasswordFormData): Promise<{}> {
    return api.put('/auth/change-password', data);
  },

  /**
   * Check if user is authenticated (has valid token)
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('accessToken');
  },

  /**
   * Get stored access token
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  },
};
