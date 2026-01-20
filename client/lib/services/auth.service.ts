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

    // Store both tokens in localStorage for persistence
    if (data?.accessToken) {
      localStorage.setItem('accessToken', data.accessToken);
    }
    if (data?.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken);
    }

    return data;
  },

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const data = await api.post<AuthResponse>('/auth/refresh', {
      refreshToken,
    });

    // Update stored tokens
    if (data?.accessToken) {
      localStorage.setItem('accessToken', data.accessToken);
    }
    if (data?.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken);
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
      localStorage.removeItem('refreshToken');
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
   * Returns true if either access token or refresh token exists
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    // User is considered authenticated if they have either token
    return !!(localStorage.getItem('accessToken') || localStorage.getItem('refreshToken'));
  },

  /**
   * Get stored access token
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  },

  /**
   * Get stored refresh token
   */
  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refreshToken');
  },
};
