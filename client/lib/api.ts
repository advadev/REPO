import { Facility, MenuCategory, MenuItem, ContactSubmission } from '@/types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private getAuthHeader(): HeadersInit {
    if (typeof window === 'undefined') return {};

    const token = localStorage.getItem('adminToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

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
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async uploadImage(file: File, folder: string = 'afc'): Promise<string> {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);

    const response = await fetch(`${this.baseURL}/upload`, {
      method: 'POST',
      headers: this.getAuthHeader(),
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'Image upload failed',
      }));
      throw new Error(error.message || 'Image upload failed');
    }

    const data = await response.json();
    return data.url;
  }
}

export const api = new ApiClient(API_BASE_URL);

// Export specific API methods for convenience
export const facilitiesApi = {
  getAll: (type?: string): Promise<Facility[]> => {
    const params = type ? { type } : undefined;
    return api.get<Facility[]>('/facilities', params);
  },
  getById: (id: string): Promise<Facility> => api.get<Facility>(`/facilities/${id}`),
  create: (data: any): Promise<Facility> => api.post<Facility>('/facilities', data),
  update: (id: string, data: any): Promise<Facility> => api.put<Facility>(`/facilities/${id}`, data),
  delete: (id: string): Promise<{ success: boolean }> => api.delete<{ success: boolean }>(`/facilities/${id}`),
};

export const menuApi = {
  getCategories: () => api.get('/menu/categories'),
  getItems: (category?: string) => {
    const endpoint = category
      ? `/menu/categories/${category}/items`
      : '/menu/items';
    return api.get(endpoint);
  },
  createCategory: (data: any) => api.post('/menu/categories', data),
  createItem: (data: any) => api.post('/menu/items', data),
  updateItem: (id: string, data: any) => api.put(`/menu/items/${id}`, data),
  deleteItem: (id: string) => api.delete(`/menu/items/${id}`),
};

export const contactApi = {
  submit: (data: any) => api.post('/contact', data),
  getSubmissions: () => api.get('/contact/submissions'),
  markAsRead: (id: string) =>
    api.put(`/contact/submissions/${id}/read`, {}),
};

export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout', {}),
  getMe: () => api.get('/auth/me'),
};
