// Shared TypeScript types for the American Family Club application
// These match the backend MongoDB models

export interface BilingualText {
  en: string;
  ar: string;
}

// User Types
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'admin' | 'staff';
  assignedFacility?: Facility | string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
  fullName: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Facility Types
export type FacilityType =
  | 'padel'
  | 'cafe'
  | 'restaurant'
  | 'pool'
  | 'gym'
  | 'spa'
  | 'playground'
  | 'library'
  | 'cinema'
  | 'other';

export interface Facility {
  _id: string;
  type: FacilityType;
  name: BilingualText;
  slug: string;
  description: BilingualText;
  images: string[];
  thumbnail?: string;
  operatingHours?: any;
  amenities?: any;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Event Types
export type EventCategory =
  | 'tournament'
  | 'workshop'
  | 'gala'
  | 'family'
  | 'sports'
  | 'cultural';

export interface Event {
  _id: string;
  title: BilingualText;
  slug: string;
  description: BilingualText;
  category: EventCategory;
  startDate: string;
  endDate: string;
  venue?: Venue | string;
  images: string[];
  capacity?: number;
  registrationDeadline?: string;
  price?: BilingualText;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Venue Types
export interface Venue {
  _id: string;
  name: BilingualText;
  slug: string;
  description: BilingualText;
  capacity?: number;
  images: string[];
  amenities: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Menu Types
export interface MenuCategory {
  _id: string;
  name: BilingualText;
  slug: string;
  description?: BilingualText;
  image?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  _id: string;
  name: BilingualText;
  slug: string;
  description?: BilingualText;
  category: MenuCategory | string;
  price: number;
  images: string[];
  allergens: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isAvailable: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

// Inquiry (Contact Form) Types
export interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

// Subscription (Newsletter) Types
export interface Subscription {
  _id: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  count?: number;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    stack?: string;
  };
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface SubscriptionFormData {
  email: string;
}

export interface FacilityFormData {
  type: FacilityType;
  name: BilingualText;
  slug: string;
  description: BilingualText;
  images?: string[];
  thumbnail?: string;
  operatingHours?: any;
  amenities?: any;
  isActive?: boolean;
}

export interface EventFormData {
  title: BilingualText;
  slug: string;
  description: BilingualText;
  category: EventCategory;
  startDate: string;
  endDate: string;
  venue?: string;
  images?: string[];
  capacity?: number;
  registrationDeadline?: string;
  price?: BilingualText;
  isActive?: boolean;
}

export interface VenueFormData {
  name: BilingualText;
  slug: string;
  description: BilingualText;
  capacity?: number;
  images?: string[];
  amenities?: string[];
  isActive?: boolean;
}

export interface MenuCategoryFormData {
  name: BilingualText;
  slug: string;
  description?: BilingualText;
  image?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export interface MenuItemFormData {
  name: BilingualText;
  slug: string;
  description?: BilingualText;
  category: string;
  price: number;
  images?: string[];
  allergens?: string[];
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isAvailable?: boolean;
  displayOrder?: number;
}

export interface UserFormData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'admin' | 'staff';
  assignedFacility?: string;
  isActive?: boolean;
}

export interface UpdateProfileFormData {
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
}

// Locale Type
export type Locale = 'en' | 'ar';
