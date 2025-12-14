// Shared TypeScript types for the American Family Club application

export interface BilingualText {
  en: string;
  ar: string;
}

export interface Facility {
  _id: string;
  type: 'padel' | 'cafe' | 'restaurant' | 'gym' | 'pool' | 'other';
  name: BilingualText;
  description: BilingualText;
  images: string[];
  thumbnail?: string;
  pricing?: {
    type: 'hourly' | 'daily' | 'membership';
    amount: number;
    currency: 'SYP' | 'USD';
  };
  operatingHours?: {
    [day: string]: { open: string; close: string } | 'closed';
  };
  amenities: BilingualText;
  capacity?: number;
  isActive: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Venue {
  _id: string;
  slug: string;
  type: 'restaurant' | 'cafe' | 'pizza' | 'burger' | 'bakery' | 'juice-bar' | 'other';
  name: BilingualText;
  description: BilingualText;
  image: string;
  thumbnail?: string;
  cuisine?: BilingualText; // e.g., "Italian", "American", "Middle Eastern"
  operatingHours?: {
    [day: string]: { open: string; close: string } | 'closed';
  };
  location?: BilingualText;
  phone?: string;
  isActive: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface MenuCategory {
  _id: string;
  venueId: string; // Reference to Venue
  name: BilingualText;
  slug: string;
  description?: BilingualText;
  icon?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  _id: string;
  venueId: string; // Reference to Venue
  categoryId: string; // Reference to MenuCategory
  name: BilingualText;
  description?: BilingualText;
  price: number;
  currency: 'SYP' | 'USD';
  image?: string;
  allergens?: BilingualText;
  dietaryInfo?: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
  isAvailable: boolean;
  isFeatured?: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  _id: string;
  title: BilingualText;
  description: BilingualText;
  image: string;
  startDate: string;
  endDate: string;
  location: BilingualText;
  capacity: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  price?: number;
  registrants: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ContactSubmission {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  language: 'en' | 'ar';
  isRead: boolean;
  respondedAt?: string;
  createdAt: string;
}

export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff';
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export type Locale = 'en' | 'ar';
