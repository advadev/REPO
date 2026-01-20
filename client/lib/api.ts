/**
 * API Client for American Family Club
 * Handles all communication with the backend API
 */

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

/**
 * Standard API response format from backend
 */
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  count?: number;
}

/**
 * API error response format
 */
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    stack?: string;
  };
}

/**
 * Custom error class that includes error code
 */
class ApiErrorWithCode extends Error {
  code: string;

  constructor(message: string, code: string) {
    super(message);
    this.code = code;
    this.name = 'ApiErrorWithCode';
  }
}

class ApiClient {
  private baseURL: string;
  private isRefreshing: boolean = false;
  private refreshPromise: Promise<string> | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  /**
   * Get authorization header with JWT token
   */
  private getAuthHeader(): HeadersInit {
    if (typeof window === 'undefined') return {};

    const token = localStorage.getItem('accessToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  /**
   * Refresh access token using refresh token
   */
  private async refreshAccessToken(): Promise<string> {
    // If already refreshing, return the existing promise
    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise;
    }

    this.isRefreshing = true;
    this.refreshPromise = (async () => {
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const response = await fetch(`${this.baseURL}/auth/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({ refreshToken }),
        });

        if (!response.ok) {
          // Refresh failed - clear tokens and throw error
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          throw new Error('Failed to refresh token');
        }

        const data: ApiResponse<{
          accessToken: string;
          refreshToken: string;
        }> = await response.json();

        // Update stored tokens
        if (data.data.accessToken) {
          localStorage.setItem('accessToken', data.data.accessToken);
        }
        if (data.data.refreshToken) {
          localStorage.setItem('refreshToken', data.data.refreshToken);
        }

        return data.data.accessToken;
      } finally {
        this.isRefreshing = false;
        this.refreshPromise = null;
      }
    })();

    return this.refreshPromise;
  }

  /**
   * Generic GET request with automatic token refresh
   */
  async get<T>(
    endpoint: string,
    params?: Record<string, string>,
    retry: boolean = true
  ): Promise<T> {
    const url = new URL(`${this.baseURL}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    let response = await fetch(url.toString(), {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include', // Include cookies for refresh tokens
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && retry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        response = await fetch(url.toString(), {
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeader(),
          },
          credentials: 'include',
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: 'An error occurred',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || `HTTP ${response.status}`,
        error.error.code
      );
    }

    const data: ApiResponse<T> = await response.json();
    return data.data;
  }

  /**
   * Generic POST request with automatic token refresh
   */
  async post<T>(endpoint: string, body: any, retry: boolean = true): Promise<T> {
    // Don't retry refresh endpoint to avoid infinite loop
    const shouldRetry = retry && endpoint !== '/auth/refresh';

    let response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(body),
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && shouldRetry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        response = await fetch(`${this.baseURL}${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeader(),
          },
          credentials: 'include',
          body: JSON.stringify(body),
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: 'An error occurred',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || `HTTP ${response.status}`,
        error.error.code
      );
    }

    const data: ApiResponse<T> = await response.json();
    return data.data;
  }

  /**
   * Generic PUT request with automatic token refresh
   */
  async put<T>(endpoint: string, body: any, retry: boolean = true): Promise<T> {
    let response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(body),
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && retry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        response = await fetch(`${this.baseURL}${endpoint}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeader(),
          },
          credentials: 'include',
          body: JSON.stringify(body),
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: 'An error occurred',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || `HTTP ${response.status}`,
        error.error.code
      );
    }

    const data: ApiResponse<T> = await response.json();
    return data.data;
  }

  /**
   * Generic DELETE request with automatic token refresh
   */
  async delete<T>(endpoint: string, retry: boolean = true): Promise<T> {
    let response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && retry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        response = await fetch(`${this.baseURL}${endpoint}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeader(),
          },
          credentials: 'include',
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UNKNOWN_ERROR',
          message: 'An error occurred',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || `HTTP ${response.status}`,
        error.error.code
      );
    }

    const data: ApiResponse<T> = await response.json();
    return data.data;
  }

  /**
   * Upload single image to Cloudinary with automatic token refresh
   */
  async uploadImage(file: File, retry: boolean = true): Promise<{
    url: string;
    publicId: string;
    width: number;
    height: number;
    format: string;
  }> {
    const formData = new FormData();
    formData.append('image', file);

    let response = await fetch(`${this.baseURL}/upload/image`, {
      method: 'POST',
      headers: this.getAuthHeader(),
      credentials: 'include',
      body: formData,
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && retry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        const retryFormData = new FormData();
        retryFormData.append('image', file);
        response = await fetch(`${this.baseURL}/upload/image`, {
          method: 'POST',
          headers: this.getAuthHeader(),
          credentials: 'include',
          body: retryFormData,
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UPLOAD_ERROR',
          message: 'Image upload failed',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || 'Image upload failed',
        error.error.code
      );
    }

    const data: ApiResponse<{
      url: string;
      publicId: string;
      width: number;
      height: number;
      format: string;
    }> = await response.json();
    return data.data;
  }

  /**
   * Upload multiple images to Cloudinary with automatic token refresh
   */
  async uploadImages(files: File[], retry: boolean = true): Promise<
    Array<{
      url: string;
      publicId: string;
      width: number;
      height: number;
      format: string;
    }>
  > {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    let response = await fetch(`${this.baseURL}/upload/images`, {
      method: 'POST',
      headers: this.getAuthHeader(),
      credentials: 'include',
      body: formData,
    });

    // If 401 and we have a refresh token, try to refresh and retry
    if (response.status === 401 && retry && localStorage.getItem('refreshToken')) {
      try {
        await this.refreshAccessToken();
        // Retry the request with new token
        const retryFormData = new FormData();
        files.forEach((file) => {
          retryFormData.append('images', file);
        });
        response = await fetch(`${this.baseURL}/upload/images`, {
          method: 'POST',
          headers: this.getAuthHeader(),
          credentials: 'include',
          body: retryFormData,
        });
      } catch (refreshError) {
        // Refresh failed, clear tokens and throw original error
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        success: false,
        error: {
          code: 'UPLOAD_ERROR',
          message: 'Images upload failed',
        },
      }));
      throw new ApiErrorWithCode(
        error.error.message || 'Images upload failed',
        error.error.code
      );
    }

    const data: ApiResponse<
      Array<{
        url: string;
        publicId: string;
        width: number;
        height: number;
        format: string;
      }>
    > = await response.json();
    return data.data;
  }

  /**
   * Delete image from Cloudinary
   */
  async deleteImage(publicId: string): Promise<{}> {
    return this.delete(`/upload/${encodeURIComponent(publicId)}`);
  }
}

export const api = new ApiClient(API_BASE_URL);
