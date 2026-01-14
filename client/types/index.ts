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
  assignedFacilities?: (Facility | string)[];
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
  amenities?: {
    en: string[];
    ar: string[];
  };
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
  image: string;
  category: EventCategory;
  startDate: string;
  endDate: string;
  location: BilingualText;
  facility?: Facility | string;
  capacity?: number;
  ageRestriction?: {
    min?: number;
    max?: number;
  };
  requirements?: BilingualText & { en: string[]; ar: string[] };
  status: 'draft' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  organizer?: {
    name?: string;
    contact?: string;
  };
  tags?: string[];
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Venue Types
export type VenueType =
  | 'restaurant'
  | 'cafe'
  | 'pizza'
  | 'burger'
  | 'bakery'
  | 'juice-bar';

export interface Venue {
  _id: string;
  type: VenueType;
  name: BilingualText;
  slug: string;
  description: BilingualText;
  image: string;
  cuisine?: BilingualText;
  operatingHours?: Record<string, { open: string; close: string; closed: boolean }>;
  contactInfo?: {
    phone?: string;
    extension?: string;
  };
  qrCode?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Menu Types
export interface MenuCategory {
  _id: string;
  venue: Venue | string;
  name: BilingualText;
  description?: BilingualText;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  _id: string;
  category: MenuCategory | string;
  venue: Venue | string;
  name: BilingualText;
  description?: BilingualText;
  price: {
    usd: number;
    syp: number;
  };
  image?: string;
  ingredients?: BilingualText & { en: string[]; ar: string[] };
  allergens?: BilingualText & { en: string[]; ar: string[] };
  dietaryInfo?: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
  calories?: number;
  isAvailable: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  preparationTime?: number;
  order: number;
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
  amenities?: {
    en: string[];
    ar: string[];
  };
  isActive?: boolean;
}

export interface EventFormData {
  title: BilingualText;
  slug: string;
  description: BilingualText;
  image: string;
  category: EventCategory;
  startDate: string;
  endDate: string;
  location: BilingualText;
  facility?: string;
  capacity?: number;
  ageRestriction?: {
    min?: number;
    max?: number;
  };
  requirements?: {
    en: string[];
    ar: string[];
  };
  status?: 'draft' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  organizer?: {
    name?: string;
    contact?: string;
  };
  tags?: string[];
  isFeatured?: boolean;
  isActive?: boolean;
}

export interface VenueFormData {
  type: VenueType;
  name: BilingualText;
  slug: string;
  description: BilingualText;
  image: string;
  cuisine?: BilingualText;
  operatingHours?: Record<string, { open: string; close: string; closed: boolean }>;
  contactInfo?: {
    phone?: string;
    extension?: string;
  };
  order?: number;
  isActive?: boolean;
}

export interface MenuCategoryFormData {
  venue: string;
  name: BilingualText;
  description?: BilingualText;
  order?: number;
  isActive?: boolean;
}

export interface MenuItemFormData {
  category: string;
  venue: string;
  name: BilingualText;
  description?: BilingualText;
  price: {
    usd: number;
    syp: number;
  };
  image?: string;
  ingredients?: {
    en: string[];
    ar: string[];
  };
  allergens?: {
    en: string[];
    ar: string[];
  };
  dietaryInfo?: ('vegetarian' | 'vegan' | 'gluten-free' | 'halal')[];
  calories?: number;
  isAvailable?: boolean;
  isPopular?: boolean;
  isFeatured?: boolean;
  preparationTime?: number;
  order?: number;
}

export interface UserFormData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'admin' | 'staff';
  assignedFacilities?: string[];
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

// Daily Cash Income Types
export interface DailyCashIncome {
  _id: string;
  facility: Facility | string;
  date: string;
  amount: {
    usd: number;
    syp: number;
  };
  submittedBy: User | string;
  notes?: string;
  isVerified: boolean;
  verifiedBy?: User | string;
  verifiedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyCashIncomeFormData {
  facility: string;
  date: string;
  amount: {
    usd: number;
    syp: number;
  };
  notes?: string;
}

export interface CashIncomeSummary {
  totalUsd: number;
  totalSyp: number;
  count: number;
}

export interface CashIncomeByFacility {
  _id: string;
  facilityName: BilingualText;
  facilityType: FacilityType;
  totalUsd: number;
  totalSyp: number;
  count: number;
}

export interface CashIncomeDashboard {
  today: CashIncomeSummary;
  yesterday: CashIncomeSummary;
  last7Days: CashIncomeSummary;
  last30Days: CashIncomeSummary;
  todayByFacility: CashIncomeByFacility[];
}
