# American Family Club - Backend Implementation Plan

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Database Architecture](#database-architecture)
4. [API Structure](#api-structure)
5. [Authentication & Authorization](#authentication--authorization)
6. [File Upload & Media Management](#file-upload--media-management)
7. [Security Implementation](#security-implementation)
8. [Implementation Phases](#implementation-phases)
9. [Testing Strategy](#testing-strategy)
10. [Deployment & DevOps](#deployment--devops)

---

## 📌 Project Overview

**Project Name:** American Family Club Digital Platform
**Type:** Premium Heritage Club Management System
**Location:** Aleppo, Syria (Est. 1876)
**Backend Framework:** Express.js + TypeScript
**Database:** MongoDB with Mongoose ODM

### Core Features to Implement
- ✅ Facility Management (Padel, Pool, Restaurant, Cafe, Gym)
- ✅ Digital QR Menu System (Multi-venue support)
- ✅ Event Booking & Management
- ✅ Member Authentication & Profiles
- ✅ Blog/Article System (SEO)
- ✅ Booking & Reservation System
- ✅ Contact Form & Inquiries
- ✅ Newsletter Subscriptions
- ✅ Admin Dashboard API

---

## 🛠 Technology Stack

### Core Technologies
```json
{
  "runtime": "Node.js v20+",
  "framework": "Express.js v4.19+",
  "language": "TypeScript v5.5+",
  "database": "MongoDB v7.0+",
  "odm": "Mongoose v8.5+",
  "validation": "Joi / Zod",
  "authentication": "JWT (jsonwebtoken)",
  "security": "helmet, cors, express-rate-limit"
}
```

### Additional Packages
```bash
# Core dependencies
npm install express mongoose dotenv cors helmet
npm install jsonwebtoken bcryptjs
npm install express-validator joi
npm install cloudinary multer
npm install nodemailer

# Development dependencies
npm install -D typescript @types/node @types/express
npm install -D @types/jsonwebtoken @types/bcryptjs
npm install -D nodemon ts-node
npm install -D @types/cors @types/multer
npm install -D jest supertest @types/jest @types/supertest
```

---

## 🗄 Database Architecture

### Database Design Principles
1. **Bilingual Support**: All text fields have `{ en: string, ar: string }` structure
2. **Soft Deletes**: Use `isActive` flag instead of hard deletes
3. **Timestamps**: All models have `createdAt` and `updatedAt`
4. **Indexing**: Critical fields indexed for performance
5. **Referencing**: Use ObjectId references for relationships

---

### Schema Definitions

#### 1. **User Schema**
```typescript
// models/User.ts
interface IUser {
  _id: ObjectId;
  email: string;                    // Unique, indexed
  password: string;                 // Hashed with bcrypt
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'member' | 'admin' | 'staff';
  membershipId?: string;            // Unique membership number
  membershipStatus: 'active' | 'inactive' | 'suspended';
  membershipTier?: 'basic' | 'premium' | 'vip';
  joinDate?: Date;
  dateOfBirth?: Date;
  address?: {
    street?: string;
    city?: string;
    country?: string;
  };
  avatar?: string;                  // Cloudinary URL
  preferences: {
    language: 'en' | 'ar';
    notifications: boolean;
    newsletter: boolean;
  };
  emailVerified: boolean;
  verificationToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  lastLogin?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
email: unique, sparse
membershipId: unique, sparse
role: non-unique
isActive: non-unique
```

#### 2. **Facility Schema**
```typescript
// models/Facility.ts
interface IFacility {
  _id: ObjectId;
  type: 'padel' | 'restaurant' | 'cafe' | 'pool' | 'gym' | 'other';
  name: {
    en: string;
    ar: string;
  };
  slug: string;                     // URL-friendly, unique
  description: {
    en: string;
    ar: string;
  };
  images: string[];                 // Cloudinary URLs
  thumbnail: string;                // Main image
  capacity?: number;                // Max occupancy
  amenities?: {
    en: string[];
    ar: string[];
  };
  operatingHours: {
    [day: string]: {                // monday, tuesday, etc.
      open: string;                 // "09:00"
      close: string;                // "22:00"
      closed: boolean;
    };
  };
  pricing?: {
    type: 'hourly' | 'daily' | 'membership' | 'free';
    amount?: number;
    currency: 'USD' | 'SYP';
    details?: {
      en: string;
      ar: string;
    };
  };
  bookingRequired: boolean;
  location?: {
    building?: string;
    floor?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  contactInfo?: {
    phone?: string;
    email?: string;
    extension?: string;
  };
  order: number;                    // Display order
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
type: non-unique
slug: unique
isActive: non-unique
isFeatured: non-unique
```

#### 3. **Event Schema**
```typescript
// models/Event.ts
interface IEvent {
  _id: ObjectId;
  title: {
    en: string;
    ar: string;
  };
  slug: string;
  description: {
    en: string;
    ar: string;
  };
  image: string;                    // Featured image
  category: 'tournament' | 'workshop' | 'gala' | 'family' | 'sports' | 'cultural';
  startDate: Date;
  endDate: Date;
  location: {
    en: string;
    ar: string;
  };
  facility?: ObjectId;              // Reference to Facility
  capacity: number;
  registeredCount: number;
  price: number;
  currency: 'USD' | 'SYP';
  registrationDeadline?: Date;
  ageRestriction?: {
    min?: number;
    max?: number;
  };
  requirements?: {
    en: string[];
    ar: string[];
  };
  status: 'draft' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  registrants: ObjectId[];          // Reference to User
  organizer?: {
    name: string;
    contact?: string;
  };
  tags?: string[];
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
slug: unique
status: non-unique
startDate: non-unique (sorted queries)
isFeatured: non-unique
```

#### 4. **MenuCategory Schema**
```typescript
// models/MenuCategory.ts
interface IMenuCategory {
  _id: ObjectId;
  venue: ObjectId;                  // Reference to Facility
  name: {
    en: string;
    ar: string;
  };
  description?: {
    en: string;
    ar: string;
  };
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
venue: non-unique
isActive: non-unique
```

#### 5. **MenuItem Schema**
```typescript
// models/MenuItem.ts
interface IMenuItem {
  _id: ObjectId;
  category: ObjectId;               // Reference to MenuCategory
  venue: ObjectId;                  // Reference to Facility
  name: {
    en: string;
    ar: string;
  };
  description?: {
    en: string;
    ar: string;
  };
  price: number;
  currency: 'USD' | 'SYP';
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
  isAvailable: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  preparationTime?: number;         // Minutes
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
category: non-unique
venue: non-unique
isAvailable: non-unique
isPopular: non-unique
```

#### 6. **Venue Schema** (for Menu System)
```typescript
// models/Venue.ts
interface IVenue {
  _id: ObjectId;
  slug: string;
  type: 'restaurant' | 'cafe' | 'pizza' | 'burger' | 'bakery' | 'juice-bar';
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  cuisine?: {
    en: string;
    ar: string;
  };
  operatingHours: {
    [day: string]: {
      open: string;
      close: string;
      closed: boolean;
    };
  };
  contactInfo?: {
    phone?: string;
    extension?: string;
  };
  qrCode?: string;                  // Generated QR code URL
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
slug: unique
type: non-unique
isActive: non-unique
```

#### 7. **Booking Schema**
```typescript
// models/Booking.ts
interface IBooking {
  _id: ObjectId;
  user: ObjectId;                   // Reference to User
  facility: ObjectId;               // Reference to Facility
  bookingType: 'facility' | 'event';
  event?: ObjectId;                 // Reference to Event (if event booking)
  date: Date;
  timeSlot?: {
    start: string;                  // "09:00"
    end: string;                    // "11:00"
  };
  numberOfPeople?: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  totalAmount: number;
  currency: 'USD' | 'SYP';
  specialRequests?: string;
  confirmationCode: string;         // Unique booking code
  cancelledAt?: Date;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
user: non-unique
facility: non-unique
event: non-unique
status: non-unique
date: non-unique (for availability checks)
confirmationCode: unique
```

#### 8. **Article/Blog Schema**
```typescript
// models/Article.ts
interface IArticle {
  _id: ObjectId;
  title: {
    en: string;
    ar: string;
  };
  slug: string;
  excerpt: {
    en: string;
    ar: string;
  };
  content: {
    en: string;                     // HTML or Markdown
    ar: string;
  };
  featuredImage: string;
  author: ObjectId;                 // Reference to User
  category: 'news' | 'events' | 'heritage' | 'community' | 'sports';
  tags: string[];
  publishDate: Date;
  status: 'draft' | 'published' | 'archived';
  views: number;
  seo: {
    metaTitle?: {
      en: string;
      ar: string;
    };
    metaDescription?: {
      en: string;
      ar: string;
    };
    keywords?: string[];
  };
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
slug: unique
status: non-unique
publishDate: non-unique (sorted queries)
category: non-unique
isFeatured: non-unique
```

#### 9. **Offer Schema** (Promotions)
```typescript
// models/Offer.ts
interface IOffer {
  _id: ObjectId;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  offerType: 'discount' | 'special' | 'seasonal';
  discountPercentage?: number;
  applicableTo: ('facilities' | 'events' | 'membership')[];
  facilities?: ObjectId[];
  events?: ObjectId[];
  startDate: Date;
  endDate: Date;
  code?: string;                    // Promo code
  termsConditions?: {
    en: string;
    ar: string;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
code: unique, sparse
isActive: non-unique
startDate, endDate: compound index
```

#### 10. **Contact/Inquiry Schema**
```typescript
// models/Inquiry.ts
interface IInquiry {
  _id: ObjectId;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  inquiryType: 'general' | 'membership' | 'event' | 'booking' | 'complaint';
  status: 'new' | 'in-progress' | 'resolved' | 'closed';
  assignedTo?: ObjectId;            // Reference to User (staff)
  response?: string;
  respondedAt?: Date;
  respondedBy?: ObjectId;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
status: non-unique
inquiryType: non-unique
priority: non-unique
```

#### 11. **Newsletter Subscription Schema**
```typescript
// models/Subscription.ts
interface ISubscription {
  _id: ObjectId;
  email: string;                    // Unique
  status: 'active' | 'unsubscribed';
  preferences: {
    events: boolean;
    news: boolean;
    offers: boolean;
  };
  language: 'en' | 'ar';
  subscribedAt: Date;
  unsubscribedAt?: Date;
  verificationToken?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Indexes
email: unique
status: non-unique
```

---

## 🔌 API Structure

### Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.afcaleppo.com/api/v1
```

### API Versioning Strategy
- Version in URL path: `/api/v1/`, `/api/v2/`
- Maintain v1 for backward compatibility
- Deprecation warnings in headers

---

### Endpoint Structure

#### **Authentication Endpoints**
```typescript
POST   /api/v1/auth/register          // Member registration
POST   /api/v1/auth/login             // Login (email + password)
POST   /api/v1/auth/logout            // Logout (clear session)
POST   /api/v1/auth/refresh-token     // Refresh JWT token
POST   /api/v1/auth/forgot-password   // Request password reset
POST   /api/v1/auth/reset-password    // Reset password with token
POST   /api/v1/auth/verify-email      // Verify email with token
GET    /api/v1/auth/me                // Get current user [Protected]
PUT    /api/v1/auth/update-profile    // Update profile [Protected]
PUT    /api/v1/auth/change-password   // Change password [Protected]
```

#### **Facility Endpoints**
```typescript
GET    /api/v1/facilities                    // Get all facilities (with filters)
GET    /api/v1/facilities/:id                // Get single facility
GET    /api/v1/facilities/slug/:slug         // Get by slug
GET    /api/v1/facilities/type/:type         // Filter by type
POST   /api/v1/facilities                    // Create facility [Admin]
PUT    /api/v1/facilities/:id                // Update facility [Admin]
DELETE /api/v1/facilities/:id                // Delete facility [Admin]
GET    /api/v1/facilities/:id/availability   // Check availability
```

**Query Parameters:**
```
?type=padel           // Filter by type
?isActive=true        // Filter active
?isFeatured=true      // Featured only
?page=1&limit=10      // Pagination
?sort=name            // Sort by field
```

#### **Event Endpoints**
```typescript
GET    /api/v1/events                        // Get all events
GET    /api/v1/events/:id                    // Get single event
GET    /api/v1/events/slug/:slug             // Get by slug
GET    /api/v1/events/upcoming               // Upcoming events only
GET    /api/v1/events/featured               // Featured events
POST   /api/v1/events                        // Create event [Admin]
PUT    /api/v1/events/:id                    // Update event [Admin]
DELETE /api/v1/events/:id                    // Delete event [Admin]
POST   /api/v1/events/:id/register           // Register for event [Member]
DELETE /api/v1/events/:id/unregister         // Unregister [Member]
GET    /api/v1/events/:id/registrants        // Get registrants [Admin]
```

**Query Parameters:**
```
?status=upcoming      // Filter by status
?category=tournament  // Filter by category
?startDate=2025-01-01 // Events after date
?isFeatured=true      // Featured only
?page=1&limit=10      // Pagination
```

#### **Menu/Venue Endpoints**
```typescript
GET    /api/v1/venues                        // Get all venues
GET    /api/v1/venues/:id                    // Get single venue
GET    /api/v1/venues/slug/:slug             // Get by slug with full menu
GET    /api/v1/venues/:id/menu               // Get venue menu
GET    /api/v1/venues/:id/qr                 // Generate/Get QR code
POST   /api/v1/venues                        // Create venue [Admin]
PUT    /api/v1/venues/:id                    // Update venue [Admin]
DELETE /api/v1/venues/:id                    // Delete venue [Admin]

// Menu Categories
GET    /api/v1/menu-categories               // Get all categories
GET    /api/v1/menu-categories/:id           // Get single category
POST   /api/v1/menu-categories               // Create category [Admin]
PUT    /api/v1/menu-categories/:id           // Update category [Admin]
DELETE /api/v1/menu-categories/:id           // Delete category [Admin]

// Menu Items
GET    /api/v1/menu-items                    // Get all items
GET    /api/v1/menu-items/:id                // Get single item
GET    /api/v1/menu-items/category/:id       // Items by category
GET    /api/v1/menu-items/venue/:id          // Items by venue
POST   /api/v1/menu-items                    // Create item [Admin]
PUT    /api/v1/menu-items/:id                // Update item [Admin]
DELETE /api/v1/menu-items/:id                // Delete item [Admin]
PATCH  /api/v1/menu-items/:id/availability   // Toggle availability [Admin]
```

#### **Booking Endpoints**
```typescript
GET    /api/v1/bookings                      // Get all bookings [Admin]
GET    /api/v1/bookings/my-bookings          // User's bookings [Member]
GET    /api/v1/bookings/:id                  // Get single booking
POST   /api/v1/bookings                      // Create booking [Member]
PUT    /api/v1/bookings/:id                  // Update booking [Admin]
PATCH  /api/v1/bookings/:id/cancel           // Cancel booking [Member/Admin]
PATCH  /api/v1/bookings/:id/confirm          // Confirm booking [Admin]
GET    /api/v1/bookings/facility/:id/slots   // Available time slots
```

#### **Article/Blog Endpoints**
```typescript
GET    /api/v1/articles                      // Get all articles
GET    /api/v1/articles/:id                  // Get single article
GET    /api/v1/articles/slug/:slug           // Get by slug
GET    /api/v1/articles/featured             // Featured articles
POST   /api/v1/articles                      // Create article [Admin]
PUT    /api/v1/articles/:id                  // Update article [Admin]
DELETE /api/v1/articles/:id                  // Delete article [Admin]
PATCH  /api/v1/articles/:id/publish          // Publish article [Admin]
PATCH  /api/v1/articles/:id/view             // Increment view count
```

#### **Offer/Promotion Endpoints**
```typescript
GET    /api/v1/offers                        // Get all active offers
GET    /api/v1/offers/:id                    // Get single offer
POST   /api/v1/offers                        // Create offer [Admin]
PUT    /api/v1/offers/:id                    // Update offer [Admin]
DELETE /api/v1/offers/:id                    // Delete offer [Admin]
POST   /api/v1/offers/validate-code          // Validate promo code
```

#### **Contact/Inquiry Endpoints**
```typescript
GET    /api/v1/inquiries                     // Get all inquiries [Admin]
GET    /api/v1/inquiries/:id                 // Get single inquiry [Admin]
POST   /api/v1/inquiries                     // Submit inquiry [Public]
PUT    /api/v1/inquiries/:id                 // Update inquiry [Admin]
PATCH  /api/v1/inquiries/:id/respond         // Respond to inquiry [Admin]
PATCH  /api/v1/inquiries/:id/status          // Update status [Admin]
```

#### **Newsletter Endpoints**
```typescript
POST   /api/v1/newsletter/subscribe          // Subscribe [Public]
POST   /api/v1/newsletter/unsubscribe        // Unsubscribe [Public]
POST   /api/v1/newsletter/verify             // Verify email
GET    /api/v1/newsletter/subscribers        // Get all subscribers [Admin]
PUT    /api/v1/newsletter/:id/preferences    // Update preferences
```

#### **User Management Endpoints** (Admin)
```typescript
GET    /api/v1/users                         // Get all users [Admin]
GET    /api/v1/users/:id                     // Get single user [Admin]
PUT    /api/v1/users/:id                     // Update user [Admin]
DELETE /api/v1/users/:id                     // Delete user [Admin]
PATCH  /api/v1/users/:id/role                // Change user role [Admin]
PATCH  /api/v1/users/:id/status              // Change status [Admin]
GET    /api/v1/users/stats                   // User statistics [Admin]
```

#### **File Upload Endpoints**
```typescript
POST   /api/v1/upload/image                  // Upload single image [Admin]
POST   /api/v1/upload/images                 // Upload multiple images [Admin]
DELETE /api/v1/upload/:publicId              // Delete image [Admin]
```

#### **Analytics/Stats Endpoints** (Admin)
```typescript
GET    /api/v1/stats/dashboard               // Dashboard statistics
GET    /api/v1/stats/bookings                // Booking statistics
GET    /api/v1/stats/events                  // Event statistics
GET    /api/v1/stats/users                   // User statistics
GET    /api/v1/stats/revenue                 // Revenue statistics
```

---

### Response Format Standards

#### **Success Response**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "count": 10,              // For list responses
  "pagination": {           // For paginated responses
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

#### **Error Response**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  }
}
```

#### **Standard HTTP Status Codes**
```
200 - OK (Success)
201 - Created (Resource created)
204 - No Content (Delete success)
400 - Bad Request (Validation error)
401 - Unauthorized (Not authenticated)
403 - Forbidden (Not authorized)
404 - Not Found (Resource not found)
409 - Conflict (Duplicate resource)
422 - Unprocessable Entity (Validation failed)
429 - Too Many Requests (Rate limit)
500 - Internal Server Error (Server error)
```

---

## 🔐 Authentication & Authorization

### JWT Strategy

#### **Token Structure**
```typescript
// Access Token (short-lived: 15 minutes)
{
  userId: string;
  email: string;
  role: 'member' | 'admin' | 'staff';
  iat: number;
  exp: number;
}

// Refresh Token (long-lived: 7 days)
{
  userId: string;
  tokenVersion: number;
  iat: number;
  exp: number;
}
```

#### **Token Storage**
- **Access Token**: Client stores in memory (not localStorage for XSS protection)
- **Refresh Token**: HTTP-only cookie (secure, sameSite)
- **Cookie Settings**:
  ```typescript
  {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000  // 7 days
  }
  ```

### Authorization Middleware

```typescript
// middleware/auth.ts

// Verify JWT token
export const protect = async (req, res, next) => {
  // Extract token from header
  // Verify token
  // Attach user to request
}

// Check user roles
export const authorize = (...roles: string[]) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this route'
      });
    }
    next();
  }
}

// Check membership status
export const checkMembership = async (req, res, next) => {
  // Verify active membership
}
```

### Password Security
- **Hashing**: bcrypt with salt rounds of 12
- **Reset Tokens**: Crypto random bytes (32 bytes)
- **Token Expiry**: 1 hour for password reset
- **Password Policy**:
  - Minimum 8 characters
  - At least 1 uppercase, 1 lowercase, 1 number
  - Optional special characters

---

## 📤 File Upload & Media Management

### Strategy: Cloudinary Integration

#### **Configuration**
```typescript
// config/cloudinary.ts
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});
```

#### **Upload Implementation**
```typescript
// utils/upload.ts
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'afc',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [
      { width: 1200, height: 800, crop: 'limit' }
    ]
  }
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024  // 5MB
  }
});
```

#### **Image Categories (Folders)**
```
/afc/facilities     - Facility images
/afc/events         - Event images
/afc/menu           - Menu item images
/afc/articles       - Blog post images
/afc/users          - User avatars
/afc/offers         - Promotion images
```

#### **Image Optimization**
- Automatic WebP conversion
- Responsive image URLs
- Lazy loading support
- CDN delivery

---

## 🔒 Security Implementation

### Security Measures

#### 1. **Helmet.js Configuration**
```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https://res.cloudinary.com"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true
  }
}));
```

#### 2. **CORS Configuration**
```typescript
import cors from 'cors';

const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

#### 3. **Rate Limiting**
```typescript
import rateLimit from 'express-rate-limit';

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,                   // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

// Auth endpoints (stricter)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true
});

app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/register', authLimiter);
```

#### 4. **Input Validation**
```typescript
import Joi from 'joi';

// Example: User registration validation
const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  firstName: Joi.string().min(2).required(),
  lastName: Joi.string().min(2).required()
});
```

#### 5. **SQL/NoSQL Injection Prevention**
- Use Mongoose schema validation
- Sanitize user inputs
- Parameterized queries only
- No string concatenation in queries

#### 6. **XSS Protection**
```typescript
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';

app.use(mongoSanitize());  // Prevent NoSQL injection
app.use(xss());            // Prevent XSS attacks
```

#### 7. **Environment Variables**
```env
# .env file (NEVER commit to git)
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/afc
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-token-secret
CLIENT_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@afcaleppo.com
```

---

## 📅 Implementation Phases

### **Phase 1: Foundation (Week 1-2)**

#### Week 1: Project Setup
- [ ] Initialize Node.js + TypeScript project
- [ ] Set up Express server
- [ ] Configure MongoDB connection
- [ ] Set up environment variables
- [ ] Create folder structure
- [ ] Install core dependencies
- [ ] Configure ESLint + Prettier
- [ ] Set up Git repository

**Folder Structure:**
```
server/
├── src/
│   ├── config/           # Configuration files
│   │   ├── db.ts
│   │   ├── cloudinary.ts
│   │   └── email.ts
│   ├── models/           # Mongoose models
│   ├── controllers/      # Route controllers
│   ├── routes/           # Express routes
│   ├── middleware/       # Custom middleware
│   │   ├── auth.ts
│   │   ├── error.ts
│   │   └── validation.ts
│   ├── utils/            # Utility functions
│   │   ├── asyncHandler.ts
│   │   ├── ErrorResponse.ts
│   │   └── sendEmail.ts
│   ├── types/            # TypeScript types
│   ├── validators/       # Joi/Zod schemas
│   └── server.ts         # Entry point
├── tests/                # Test files
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── nodemon.json
```

#### Week 2: Core Models & Database
- [ ] Create User model
- [ ] Create Facility model
- [ ] Create Event model
- [ ] Create Venue model (Menu)
- [ ] Create MenuCategory model
- [ ] Create MenuItem model
- [ ] Set up database indexes
- [ ] Test database connections
- [ ] Create seed data script

---

### **Phase 2: Authentication System (Week 3)**

#### Tasks:
- [ ] Implement JWT authentication
- [ ] Create auth middleware
- [ ] Build registration endpoint
- [ ] Build login endpoint
- [ ] Build password reset flow
- [ ] Build email verification
- [ ] Implement refresh token rotation
- [ ] Add role-based authorization
- [ ] Test auth flows

**Deliverables:**
- Working authentication system
- Protected routes
- Email verification
- Password reset functionality

---

### **Phase 3: Facility Management (Week 4)**

#### Tasks:
- [ ] Create facility CRUD endpoints
- [ ] Implement image upload
- [ ] Add filtering & pagination
- [ ] Build availability checker
- [ ] Add facility search
- [ ] Implement featured facilities
- [ ] Test all endpoints

**Deliverables:**
- Complete facility API
- Image upload working
- Filtering & search functional

---

### **Phase 4: Event System (Week 5)**

#### Tasks:
- [ ] Create event CRUD endpoints
- [ ] Implement event registration
- [ ] Add capacity management
- [ ] Build event calendar logic
- [ ] Create upcoming events filter
- [ ] Implement featured events
- [ ] Add event notifications (email)
- [ ] Test event workflows

**Deliverables:**
- Complete event API
- Registration system
- Email notifications

---

### **Phase 5: Menu/QR System (Week 6)**

#### Tasks:
- [ ] Create venue endpoints
- [ ] Create menu category endpoints
- [ ] Create menu item endpoints
- [ ] Implement menu hierarchy
- [ ] Add dietary filters
- [ ] Generate QR codes
- [ ] Build digital menu view
- [ ] Test menu system

**Deliverables:**
- Complete menu API
- QR code generation
- Digital menu system

---

### **Phase 6: Booking System (Week 7)**

#### Tasks:
- [ ] Create Booking model
- [ ] Build booking endpoints
- [ ] Implement time slot logic
- [ ] Add availability checker
- [ ] Create booking confirmation emails
- [ ] Add cancellation flow
- [ ] Build admin booking management
- [ ] Test booking flows

**Deliverables:**
- Working booking system
- Email confirmations
- Admin management panel

---

### **Phase 7: Blog/Article System (Week 8)**

#### Tasks:
- [ ] Create Article model
- [ ] Build article CRUD endpoints
- [ ] Implement rich text content
- [ ] Add SEO metadata
- [ ] Create article categories
- [ ] Implement featured articles
- [ ] Add view counter
- [ ] Build article search

**Deliverables:**
- Complete blog API
- SEO optimization
- Search functionality

---

### **Phase 8: Additional Features (Week 9)**

#### Tasks:
- [ ] Create Offer model & endpoints
- [ ] Build contact/inquiry system
- [ ] Implement newsletter subscriptions
- [ ] Add user profile management
- [ ] Create admin statistics endpoints
- [ ] Build file upload system
- [ ] Test all integrations

**Deliverables:**
- Offers system
- Contact forms
- Newsletter management

---

### **Phase 9: Security & Optimization (Week 10)**

#### Tasks:
- [ ] Implement rate limiting
- [ ] Add input validation (all endpoints)
- [ ] Set up security headers (Helmet)
- [ ] Configure CORS properly
- [ ] Add request logging
- [ ] Implement error handling
- [ ] Optimize database queries
- [ ] Add database indexes
- [ ] Test performance

**Deliverables:**
- Secure API
- Optimized queries
- Comprehensive error handling

---

### **Phase 10: Testing & Documentation (Week 11-12)**

#### Tasks:
- [ ] Write unit tests (Jest)
- [ ] Write integration tests
- [ ] Test all API endpoints
- [ ] Create API documentation (Postman/Swagger)
- [ ] Write deployment guide
- [ ] Create admin guide
- [ ] Test in staging environment
- [ ] Fix bugs and issues

**Deliverables:**
- Test coverage > 80%
- Complete API documentation
- Deployment ready

---

## 🧪 Testing Strategy

### Testing Stack
```json
{
  "framework": "Jest",
  "apiTesting": "Supertest",
  "coverage": "Jest Coverage",
  "mocking": "Jest Mocks"
}
```

### Test Structure
```
tests/
├── unit/
│   ├── models/
│   ├── controllers/
│   └── utils/
├── integration/
│   ├── auth.test.ts
│   ├── facilities.test.ts
│   ├── events.test.ts
│   └── bookings.test.ts
└── setup.ts
```

### Test Example
```typescript
// tests/integration/auth.test.ts
import request from 'supertest';
import app from '../../src/app';

describe('Authentication', () => {
  describe('POST /api/v1/auth/register', () => {
    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({
          email: 'test@example.com',
          password: 'Password123',
          firstName: 'John',
          lastName: 'Doe'
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('token');
    });
  });
});
```

### Testing Checklist
- [ ] Unit tests for all models
- [ ] Unit tests for utilities
- [ ] Integration tests for auth flow
- [ ] Integration tests for CRUD operations
- [ ] Test error handling
- [ ] Test validation
- [ ] Test authorization
- [ ] Performance testing
- [ ] Load testing

---

## 🚀 Deployment & DevOps

### Deployment Options

#### **Option 1: VPS (DigitalOcean, Linode, Vultr)**
**Recommended for full control**

**Stack:**
```
- Ubuntu 22.04 LTS
- Node.js v20 LTS
- PM2 process manager
- Nginx reverse proxy
- MongoDB Atlas (cloud database)
- Cloudinary (image hosting)
- Let's Encrypt SSL
```

**Setup Steps:**
1. Provision VPS (2GB RAM minimum)
2. Install Node.js & PM2
3. Configure Nginx
4. Set up SSL certificate
5. Deploy application
6. Configure PM2 for auto-restart

#### **Option 2: Platform as a Service (Heroku, Railway, Render)**
**Recommended for quick deployment**

**Pros:**
- Easy deployment (Git push)
- Auto-scaling
- Free tier available
- Managed SSL

**Cons:**
- Less control
- Potential cold starts
- Cost increases with scale

#### **Option 3: Containerization (Docker + Cloud Run / AWS ECS)**
**Recommended for scalability**

**Dockerfile Example:**
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["node", "dist/server.js"]
```

---

### CI/CD Pipeline

#### **GitHub Actions Workflow**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
      - name: Check coverage
        run: npm run test:coverage

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to VPS
        run: |
          ssh user@server 'cd /app && git pull && npm install && npm run build && pm2 restart afc-api'
```

---

### Environment Configuration

#### **Development**
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/afc_dev
CLIENT_URL=http://localhost:3000
```

#### **Staging**
```env
NODE_ENV=staging
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/afc_staging
CLIENT_URL=https://staging.afcaleppo.com
```

#### **Production**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/afc_prod
CLIENT_URL=https://afcaleppo.com
```

---

### Monitoring & Logging

#### **Tools:**
- **Logging**: Winston / Pino
- **Error Tracking**: Sentry
- **Performance**: New Relic / DataDog
- **Uptime**: UptimeRobot
- **Analytics**: Google Analytics

#### **Logging Setup:**
```typescript
// utils/logger.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

export default logger;
```

---

## 📊 Performance Optimization

### Database Optimization
- [ ] Create indexes on frequently queried fields
- [ ] Use projection to return only needed fields
- [ ] Implement query result caching (Redis)
- [ ] Use aggregation pipelines for complex queries
- [ ] Implement database connection pooling

### API Optimization
- [ ] Implement response compression (gzip)
- [ ] Add pagination to all list endpoints
- [ ] Cache frequently accessed data
- [ ] Use CDN for static assets
- [ ] Implement API response caching

### Code Optimization
- [ ] Use async/await properly
- [ ] Avoid blocking operations
- [ ] Implement lazy loading
- [ ] Optimize image processing
- [ ] Bundle and minify code

---

## 📝 Additional Considerations

### Backup Strategy
- **Database**: Automated daily backups to S3/Cloud Storage
- **Images**: Cloudinary auto-backup
- **Code**: Git repository (GitHub/GitLab)
- **Retention**: 30-day backup retention

### Scalability Plan
- **Horizontal Scaling**: Load balancer + multiple API instances
- **Database Scaling**: MongoDB sharding if needed
- **Caching**: Redis for session & data caching
- **CDN**: Cloudflare for global delivery

### Compliance
- **GDPR**: Data privacy, user consent, data deletion
- **Data Protection**: Encrypted data at rest and in transit
- **Terms of Service**: Clear terms and privacy policy

---

## 🎯 Success Metrics

### Technical KPIs
- API response time < 200ms (95th percentile)
- 99.9% uptime
- Zero critical security vulnerabilities
- Test coverage > 80%
- Database query time < 100ms

### Business KPIs
- Member registration rate
- Event booking conversion
- Menu QR code scans
- Newsletter subscription rate
- Contact form submissions

---

## 📞 Support & Maintenance

### Ongoing Tasks
- Weekly security updates
- Monthly dependency updates
- Quarterly performance audits
- Regular backup verification
- User feedback implementation

---

## ✅ Final Checklist Before Launch

- [ ] All endpoints tested and documented
- [ ] Security measures implemented
- [ ] Error handling comprehensive
- [ ] Database indexed and optimized
- [ ] Environment variables configured
- [ ] SSL certificate installed
- [ ] Backups automated
- [ ] Monitoring tools active
- [ ] Load testing completed
- [ ] Documentation complete
- [ ] Admin panel functional
- [ ] Email notifications working
- [ ] Image uploads working
- [ ] Payment integration (if applicable)
- [ ] Legal pages (Terms, Privacy) ready

---

## 📚 Resources

### Documentation
- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Best Practices](https://jwt.io/introduction)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Cloudinary Docs](https://cloudinary.com/documentation)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [PM2](https://pm2.keymetrics.io/) - Process management
- [Nginx](https://nginx.org/) - Reverse proxy

---

**Document Version:** 1.0
**Last Updated:** December 2025
**Author:** Backend Development Team
**Status:** Ready for Implementation

---

## Next Steps

1. **Review this plan** with the development team
2. **Set up development environment** following Phase 1
3. **Create GitHub repository** and initialize project
4. **Begin Week 1 tasks** from Phase 1
5. **Weekly sprint reviews** to track progress

**Questions or clarifications?** Contact the technical lead.

---

*This is a living document. Update as the project evolves.*
