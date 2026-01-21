const { z } = require('zod');

// ============================================
// Common Schemas
// ============================================

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format');

const bilingualStringSchema = z.object({
  en: z.string().min(1, 'English text is required'),
  ar: z.string().min(1, 'Arabic text is required'),
});

const bilingualStringOptionalSchema = z.object({
  en: z.string().optional(),
  ar: z.string().optional(),
});

const paginationSchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(10),
});

// ============================================
// Auth Schemas
// ============================================

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  phone: z.string().optional(),
});

/**
 * Signup Schema - SECURE
 * Only allows safe fields - role is NEVER accepted from client
 * Uses .strict() to reject any extra fields (like 'role', 'isActive', etc.)
 */
const signupSchema = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .transform(val => val.toLowerCase().trim()),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password too long')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name too long')
    .transform(val => val.trim()),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name too long')
    .transform(val => val.trim()),
  phone: z
    .string()
    .max(20, 'Phone number too long')
    .optional()
    .transform(val => val?.trim()),
}).strict(); // IMPORTANT: Reject any fields not in the schema (prevents role injection)

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
});

// ============================================
// User Schemas
// ============================================

const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  phone: z.string().optional(),
  role: z.enum(['admin', 'staff']).optional().default('staff'),
  assignedFacilities: z.array(objectIdSchema).optional(),
});

const updateUserSchema = z.object({
  firstName: z.string().min(1).max(50).optional(),
  lastName: z.string().min(1).max(50).optional(),
  phone: z.string().optional(),
  role: z.enum(['admin', 'staff']).optional(),
  assignedFacilities: z.array(objectIdSchema).optional(),
  isActive: z.boolean().optional(),
});

// ============================================
// Facility Schemas
// ============================================

const facilitySchema = z.object({
  type: z.enum(['padel', 'tennis', 'pool', 'gym', 'restaurant', 'cafe', 'playground', 'events', 'other']),
  name: bilingualStringSchema,
  description: bilingualStringSchema,
  shortDescription: bilingualStringOptionalSchema.optional(),
  images: z.array(z.string().url()).min(1, 'At least one image is required'),
  thumbnail: z.string().url().optional(),
  amenities: z.array(bilingualStringSchema).optional(),
  operatingHours: z
    .object({
      open: z.string().optional(),
      close: z.string().optional(),
      note: bilingualStringOptionalSchema.optional(),
    })
    .optional(),
  isActive: z.boolean().optional().default(true),
  order: z.number().int().optional(),
});

const updateFacilitySchema = facilitySchema.partial();

// ============================================
// Event Schemas
// ============================================

const eventSchema = z.object({
  title: bilingualStringSchema,
  description: bilingualStringSchema,
  images: z.array(z.string().url()).optional().default([]),
  thumbnail: z.string().url().optional(),
  startDate: z.string().datetime().or(z.string()),
  endDate: z.string().datetime().or(z.string()).optional(),
  facility: objectIdSchema.optional(),
  status: z.enum(['draft', 'upcoming', 'ongoing', 'past', 'cancelled']).optional().default('upcoming'),
  isActive: z.boolean().optional().default(true),
});

const updateEventSchema = eventSchema.partial();

// ============================================
// Menu Schemas
// ============================================

const priceSchema = z.object({
  usd: z.number().nonnegative('Price must be non-negative'),
  syp: z.number().nonnegative('Price must be non-negative'),
});

const menuCategorySchema = z.object({
  name: bilingualStringSchema,
  description: bilingualStringOptionalSchema.optional(),
  venue: objectIdSchema,
  image: z.string().url().optional(),
  order: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

const menuItemSchema = z.object({
  name: bilingualStringSchema,
  description: bilingualStringOptionalSchema.optional(),
  price: priceSchema,
  category: objectIdSchema,
  venue: objectIdSchema,
  image: z.string().url().optional(),
  dietaryInfo: z.array(z.enum(['vegetarian', 'vegan', 'gluten-free', 'halal', 'contains-nuts', 'dairy-free'])).optional(),
  allergens: bilingualStringOptionalSchema.optional(),
  isAvailable: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  order: z.number().int().optional().default(0),
});

const updateMenuItemSchema = menuItemSchema.partial();

// ============================================
// Venue Schemas
// ============================================

const venueSchema = z.object({
  name: bilingualStringSchema,
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  description: bilingualStringOptionalSchema.optional(),
  type: z.enum(['restaurant', 'cafe', 'bar', 'lounge', 'other']).optional().default('restaurant'),
  image: z.string().url().optional(),
  facility: objectIdSchema.optional(),
  isActive: z.boolean().optional().default(true),
  order: z.number().int().optional().default(0),
});

// ============================================
// Article Schemas
// ============================================

const articleSchema = z.object({
  title: bilingualStringSchema,
  slug: z.object({
    en: z.string().optional(),
    ar: z.string().optional(),
  }).optional(),
  content: bilingualStringSchema,
  featuredImage: z.string().url('Featured image must be a valid URL'),
  status: z.enum(['draft', 'published']).optional().default('draft'),
});

const updateArticleSchema = articleSchema.partial();

// ============================================
// Inquiry Schemas
// ============================================

const inquirySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Subject is required').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  type: z.enum(['general', 'booking', 'feedback', 'complaint', 'other']).optional().default('general'),
});

// ============================================
// Subscription Schemas
// ============================================

const subscriptionSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(),
  preferences: z.object({
    events: z.boolean().optional().default(true),
    offers: z.boolean().optional().default(true),
    newsletter: z.boolean().optional().default(true),
  }).optional(),
});

// ============================================
// Cash Income Schemas
// ============================================

const cashIncomeSchema = z.object({
  facility: objectIdSchema,
  date: z.string().datetime().or(z.string()),
  amount: z.object({
    usd: z.number().nonnegative().optional().default(0),
    syp: z.number().nonnegative().optional().default(0),
  }),
  notes: z.string().max(500).optional(),
});

const updateCashIncomeSchema = z.object({
  amount: z.object({
    usd: z.number().nonnegative().optional(),
    syp: z.number().nonnegative().optional(),
  }).optional(),
  notes: z.string().max(500).optional(),
});

// ============================================
// Exports
// ============================================

module.exports = {
  // Common
  objectIdSchema,
  bilingualStringSchema,
  paginationSchema,

  // Auth
  loginSchema,
  registerSchema,
  signupSchema,
  changePasswordSchema,

  // User
  createUserSchema,
  updateUserSchema,

  // Facility
  facilitySchema,
  updateFacilitySchema,

  // Event
  eventSchema,
  updateEventSchema,

  // Menu
  menuCategorySchema,
  menuItemSchema,
  updateMenuItemSchema,
  priceSchema,

  // Venue
  venueSchema,

  // Article
  articleSchema,
  updateArticleSchema,

  // Inquiry
  inquirySchema,

  // Subscription
  subscriptionSchema,

  // Cash Income
  cashIncomeSchema,
  updateCashIncomeSchema,
};
