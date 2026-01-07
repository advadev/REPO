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
   * Generic GET request
   */
  async get<T>(
    endpoint: string,
    params?: Record<string, string>
  ): Promise<T> {
    const url = new URL(`${this.baseURL}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include', // Include cookies for refresh tokens
    });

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
   * Generic POST request
   */
  async post<T>(endpoint: string, body: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(body),
    });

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
   * Generic PUT request
   */
  async put<T>(endpoint: string, body: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
      body: JSON.stringify(body),
    });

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
   * Generic DELETE request
   */
  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      credentials: 'include',
    });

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
   * Upload single image to Cloudinary
   */
  async uploadImage(file: File): Promise<{
    url: string;
    publicId: string;
    width: number;
    height: number;
    format: string;
  }> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${this.baseURL}/upload/image`, {
      method: 'POST',
      headers: this.getAuthHeader(),
      credentials: 'include',
      body: formData,
    });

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
   * Upload multiple images to Cloudinary
   */
  async uploadImages(files: File[]): Promise<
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

    const response = await fetch(`${this.baseURL}/upload/images`, {
      method: 'POST',
      headers: this.getAuthHeader(),
      credentials: 'include',
      body: formData,
    });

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
