# American Family Club - API Documentation

## Table of Contents
1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Error Handling](#error-handling)
4. [Endpoints](#endpoints)
   - [Authentication](#authentication-endpoints)
   - [Users](#user-endpoints)
   - [Facilities](#facility-endpoints)
   - [Events](#event-endpoints)
   - [Venues](#venue-endpoints)
   - [Menu](#menu-endpoints)
   - [Inquiries](#inquiry-endpoints)
   - [Subscriptions](#subscription-endpoints)
   - [Upload](#upload-endpoints)
5. [Integration Guide](#integration-guide)

---

## Overview

**Base URL:** `http://localhost:5000/api/v1`

**Production URL:** `https://your-domain.com/api/v1`

**Content-Type:** `application/json` (except for file uploads)

### Key Features
- RESTful API architecture
- JWT-based authentication
- Role-based access control (Admin/Staff)
- Bilingual content support (English/Arabic)
- Image upload with Cloudinary
- Rate limiting (100 requests per 15 minutes)

---

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. After logging in, you'll receive:
- **Access Token** (15 minutes expiry) - Used for API requests
- **Refresh Token** (30 days expiry) - Used to get new access tokens

### How to Authenticate

1. **Login** to get tokens
2. **Include token** in subsequent requests via:
   - **Header:** `Authorization: Bearer YOUR_ACCESS_TOKEN`
   - **Cookie:** `accessToken` (HTTP-only cookie, automatically sent)

### User Roles
- **Admin:** Full access to all endpoints
- **Staff:** Limited access, can only manage their assigned facility

---

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "stack": "Error stack trace (development only)"
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `NO_TOKEN` | 401 | No authentication token provided |
| `INVALID_TOKEN` | 401 | Invalid or expired token |
| `UNAUTHORIZED` | 403 | User doesn't have permission |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `DUPLICATE_KEY` | 400 | Duplicate value (e.g., email already exists) |
| `NO_FILE` | 400 | File upload required but not provided |

### Success Response Format

All successful responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

---

## Endpoints

## Authentication Endpoints

### 1. Login

Login with email and password to receive authentication tokens.

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "admin@afcaleppo.com",
  "password": "Admin123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "694c464343e502e2ad244ff3",
      "email": "admin@afcaleppo.com",
      "firstName": "Admin",
      "lastName": "AFC",
      "role": "admin",
      "isActive": true,
      "fullName": "Admin AFC"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Cookies Set:**
- `accessToken` (HTTP-only, 15 minutes)
- `refreshToken` (HTTP-only, 30 days)

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@afcaleppo.com",
    "password": "Admin123!"
  }'
```

---

### 2. Logout

Logout and clear authentication cookies.

**Endpoint:** `POST /auth/logout`

**Access:** Protected

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": {}
}
```

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/v1/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 3. Get Current User

Get the currently authenticated user's profile.

**Endpoint:** `GET /auth/me`

**Access:** Protected

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff3",
    "email": "admin@afcaleppo.com",
    "firstName": "Admin",
    "lastName": "AFC",
    "phone": "+963 21 123 4567",
    "role": "admin",
    "isActive": true,
    "createdAt": "2025-12-24T20:00:03.690Z",
    "updatedAt": "2025-12-25T17:57:49.345Z",
    "lastLogin": "2025-12-25T17:57:49.335Z",
    "fullName": "Admin AFC"
  }
}
```

---

### 4. Update Profile

Update the current user's profile information.

**Endpoint:** `PUT /auth/update-profile`

**Access:** Protected

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Request Body:**
```json
{
  "firstName": "Ahmad",
  "lastName": "Khalil",
  "phone": "+963 21 999 8888"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff3",
    "email": "admin@afcaleppo.com",
    "firstName": "Ahmad",
    "lastName": "Khalil",
    "phone": "+963 21 999 8888",
    "role": "admin",
    "fullName": "Ahmad Khalil"
  }
}
```

**Note:** Cannot update email or role through this endpoint.

---

### 5. Change Password

Change the current user's password.

**Endpoint:** `PUT /auth/change-password`

**Access:** Protected

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Request Body:**
```json
{
  "currentPassword": "Admin123!",
  "newPassword": "NewSecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Password changed successfully",
  "data": {}
}
```

**Errors:**
- `400 MISSING_PASSWORDS` - Current or new password missing
- `401 INCORRECT_PASSWORD` - Current password is incorrect
- `400 SAME_PASSWORD` - New password same as current

---

## User Endpoints

Admin-only endpoints for managing staff users.

### 1. Get All Users

Get a list of all users (admin and staff).

**Endpoint:** `GET /users`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "count": 3,
  "data": [
    {
      "_id": "694c464343e502e2ad244ff3",
      "email": "admin@afcaleppo.com",
      "firstName": "Admin",
      "lastName": "AFC",
      "phone": "+963 21 123 4567",
      "role": "admin",
      "isActive": true,
      "fullName": "Admin AFC"
    },
    {
      "_id": "694c464343e502e2ad244ff4",
      "email": "padel.staff@afcaleppo.com",
      "firstName": "Khaled",
      "lastName": "Hassan",
      "phone": "+963 21 111 2222",
      "role": "staff",
      "assignedFacility": {
        "_id": "694c464343e502e2ad244ff7",
        "name": {
          "en": "Padel Courts",
          "ar": "ملاعب البادل"
        },
        "slug": "padel-courts"
      },
      "isActive": true,
      "fullName": "Khaled Hassan"
    }
  ]
}
```

---

### 2. Get Single User

Get a single user by ID.

**Endpoint:** `GET /users/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff4",
    "email": "padel.staff@afcaleppo.com",
    "firstName": "Khaled",
    "lastName": "Hassan",
    "phone": "+963 21 111 2222",
    "role": "staff",
    "assignedFacility": {
      "_id": "694c464343e502e2ad244ff7",
      "name": {
        "en": "Padel Courts",
        "ar": "ملاعب البادل"
      }
    },
    "isActive": true,
    "fullName": "Khaled Hassan"
  }
}
```

---

### 3. Create User

Create a new staff user with optional facility assignment.

**Endpoint:** `POST /users`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "restaurant.staff@afcaleppo.com",
  "password": "Staff123!",
  "firstName": "Sarah",
  "lastName": "Ahmad",
  "phone": "+963 21 333 4444",
  "role": "staff",
  "assignedFacility": "694c464343e502e2ad244ff8"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff9",
    "email": "restaurant.staff@afcaleppo.com",
    "firstName": "Sarah",
    "lastName": "Ahmad",
    "phone": "+963 21 333 4444",
    "role": "staff",
    "assignedFacility": {
      "_id": "694c464343e502e2ad244ff8",
      "name": {
        "en": "Restaurant",
        "ar": "المطعم"
      }
    },
    "isActive": true,
    "fullName": "Sarah Ahmad"
  }
}
```

**Validation:**
- Email must be valid and unique
- Password min 6 characters
- Role must be 'admin' or 'staff'
- If role is 'staff', assignedFacility is required

---

### 4. Update User

Update user information (admin only).

**Endpoint:** `PUT /users/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "Sarah",
  "lastName": "Mohammad",
  "phone": "+963 21 555 6666",
  "isActive": true,
  "assignedFacility": "694c464343e502e2ad244ff8"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff9",
    "email": "restaurant.staff@afcaleppo.com",
    "firstName": "Sarah",
    "lastName": "Mohammad",
    "phone": "+963 21 555 6666",
    "role": "staff",
    "assignedFacility": {
      "_id": "694c464343e502e2ad244ff8",
      "name": {
        "en": "Restaurant",
        "ar": "المطعم"
      }
    },
    "isActive": true,
    "fullName": "Sarah Mohammad"
  }
}
```

**Note:** Cannot update password through this endpoint (use change-password).

---

### 5. Delete User

Delete a user (admin only, cannot delete self).

**Endpoint:** `DELETE /users/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {}
}
```

**Errors:**
- `400 CANNOT_DELETE_SELF` - Admin cannot delete their own account

---

## Facility Endpoints

### 1. Get All Facilities

Get all facilities with optional filtering and search.

**Endpoint:** `GET /facilities`

**Access:** Public

**Query Parameters:**
- `type` - Filter by facility type (padel, cafe, restaurant, pool, etc.)
- `search` - Search in name and description (EN/AR)

**Example:**
```
GET /facilities?type=padel
GET /facilities?search=pool
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Facilities retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "694c464343e502e2ad244ff7",
      "type": "padel",
      "name": {
        "en": "Padel Courts",
        "ar": "ملاعب البادل"
      },
      "slug": "padel-courts",
      "description": {
        "en": "Professional padel courts with modern facilities",
        "ar": "ملاعب بادل احترافية مع مرافق حديثة"
      },
      "images": [
        "https://res.cloudinary.com/..."
      ],
      "pricing": {
        "en": "100 SP/hour",
        "ar": "100 ل.س/ساعة"
      },
      "amenities": [
        "Professional courts",
        "Locker rooms",
        "Equipment rental"
      ],
      "operatingHours": {
        "en": "8 AM - 10 PM",
        "ar": "8 صباحاً - 10 مساءً"
      },
      "isActive": true,
      "createdAt": "2025-12-24T20:00:03.724Z",
      "updatedAt": "2025-12-24T20:00:03.724Z"
    }
  ]
}
```

---

### 2. Get Single Facility

Get a single facility by ID or slug.

**Endpoint:** `GET /facilities/:idOrSlug`

**Access:** Public

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Facility retrieved successfully",
  "data": {
    "_id": "694c464343e502e2ad244ff7",
    "type": "padel",
    "name": {
      "en": "Padel Courts",
      "ar": "ملاعب البادل"
    },
    "slug": "padel-courts",
    "description": {
      "en": "Professional padel courts with modern facilities",
      "ar": "ملاعب بادل احترافية مع مرافق حديثة"
    },
    "images": [
      "https://res.cloudinary.com/..."
    ],
    "pricing": {
      "en": "100 SP/hour",
      "ar": "100 ل.س/ساعة"
    },
    "amenities": [
      "Professional courts",
      "Locker rooms",
      "Equipment rental"
    ],
    "operatingHours": {
      "en": "8 AM - 10 PM",
      "ar": "8 صباحاً - 10 مساءً"
    },
    "isActive": true
  }
}
```

---

### 3. Create Facility

Create a new facility (admin only).

**Endpoint:** `POST /facilities`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "restaurant",
  "name": {
    "en": "Club Restaurant",
    "ar": "مطعم النادي"
  },
  "slug": "club-restaurant",
  "description": {
    "en": "Fine dining experience with international cuisine",
    "ar": "تجربة طعام راقية مع مأكولات عالمية"
  },
  "images": [
    "https://res.cloudinary.com/afc/image1.jpg",
    "https://res.cloudinary.com/afc/image2.jpg"
  ],
  "pricing": {
    "en": "Starting from 500 SP",
    "ar": "ابتداءً من 500 ل.س"
  },
  "amenities": [
    "Indoor seating",
    "Outdoor terrace",
    "Kids area",
    "WiFi"
  ],
  "operatingHours": {
    "en": "12 PM - 11 PM",
    "ar": "12 ظهراً - 11 مساءً"
  },
  "isActive": true
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Facility created successfully",
  "data": {
    "_id": "694c464343e502e2ad244ffa",
    "type": "restaurant",
    "name": {
      "en": "Club Restaurant",
      "ar": "مطعم النادي"
    },
    "slug": "club-restaurant",
    // ... rest of facility data
  }
}
```

**Validation:**
- `type` required (padel, cafe, restaurant, pool, gym, spa, playground, library, cinema, other)
- `name.en` and `name.ar` required
- `slug` required and must be unique
- `description.en` and `description.ar` required

---

### 4. Update Facility

Update facility information.

**Endpoint:** `PUT /facilities/:id`

**Access:**
- Admin: Can update any facility
- Staff: Can only update their assigned facility

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:** (Same as Create, all fields optional)
```json
{
  "pricing": {
    "en": "Starting from 600 SP",
    "ar": "ابتداءً من 600 ل.س"
  },
  "isActive": true
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Facility updated successfully",
  "data": {
    // Updated facility data
  }
}
```

---

### 5. Delete Facility

Delete a facility (admin only).

**Endpoint:** `DELETE /facilities/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Facility deleted successfully",
  "data": {}
}
```

---

## Event Endpoints

All event management is admin-only.

### 1. Get All Events

Get all events with optional filtering.

**Endpoint:** `GET /events`

**Access:** Public

**Query Parameters:**
- `category` - Filter by category (tournament, workshop, gala, family, sports, cultural)
- `upcoming` - If true, only show future events

**Example:**
```
GET /events?upcoming=true
GET /events?category=sports
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "694c464343e502e2ad244ffc",
      "title": {
        "en": "Summer Padel Tournament",
        "ar": "بطولة البادل الصيفية"
      },
      "slug": "summer-padel-tournament",
      "description": {
        "en": "Annual summer padel championship for all skill levels",
        "ar": "بطولة البادل الصيفية السنوية لجميع المستويات"
      },
      "category": "sports",
      "startDate": "2025-07-15T10:00:00.000Z",
      "endDate": "2025-07-17T18:00:00.000Z",
      "venue": {
        "_id": "694c464343e502e2ad244ffb",
        "name": {
          "en": "Main Sports Complex",
          "ar": "المجمع الرياضي الرئيسي"
        }
      },
      "images": [
        "https://res.cloudinary.com/..."
      ],
      "capacity": 64,
      "registrationDeadline": "2025-07-10T23:59:59.000Z",
      "price": {
        "en": "500 SP per team",
        "ar": "500 ل.س لكل فريق"
      },
      "isActive": true
    }
  ]
}
```

---

### 2. Get Single Event

Get event details by ID or slug.

**Endpoint:** `GET /events/:idOrSlug`

**Access:** Public

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {
    // Full event details (same structure as list)
  }
}
```

---

### 3. Create Event

Create a new event (admin only).

**Endpoint:** `POST /events`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": {
    "en": "New Year's Gala",
    "ar": "حفل رأس السنة"
  },
  "slug": "new-years-gala",
  "description": {
    "en": "Celebrate the new year with family and friends",
    "ar": "احتفل بالعام الجديد مع العائلة والأصدقاء"
  },
  "category": "gala",
  "startDate": "2025-12-31T20:00:00.000Z",
  "endDate": "2026-01-01T02:00:00.000Z",
  "venue": "694c464343e502e2ad244ffb",
  "images": [
    "https://res.cloudinary.com/..."
  ],
  "capacity": 200,
  "registrationDeadline": "2025-12-28T23:59:59.000Z",
  "price": {
    "en": "2000 SP per person",
    "ar": "2000 ل.س للشخص"
  },
  "isActive": true
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    // Created event data
  }
}
```

---

### 4. Update Event

Update event information (admin only).

**Endpoint:** `PUT /events/:id`

**Access:** Admin only

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    // Updated event data
  }
}
```

---

### 5. Delete Event

Delete an event (admin only).

**Endpoint:** `DELETE /events/:id`

**Access:** Admin only

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": {}
}
```

---

## Venue Endpoints

All venue management is admin-only.

### 1. Get All Venues

**Endpoint:** `GET /venues`

**Access:** Public

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Venues retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "694c464343e502e2ad244ffb",
      "name": {
        "en": "Main Sports Complex",
        "ar": "المجمع الرياضي الرئيسي"
      },
      "slug": "main-sports-complex",
      "description": {
        "en": "Our largest venue for major events",
        "ar": "أكبر قاعاتنا للفعاليات الكبرى"
      },
      "capacity": 500,
      "images": [
        "https://res.cloudinary.com/..."
      ],
      "amenities": [
        "Stage",
        "Sound system",
        "Projector",
        "Air conditioning"
      ],
      "isActive": true
    }
  ]
}
```

---

### 2. Get Single Venue

**Endpoint:** `GET /venues/:idOrSlug`

**Access:** Public

---

### 3. Create Venue

**Endpoint:** `POST /venues`

**Access:** Admin only

**Request Body:**
```json
{
  "name": {
    "en": "Garden Terrace",
    "ar": "تراس الحديقة"
  },
  "slug": "garden-terrace",
  "description": {
    "en": "Beautiful outdoor terrace for family gatherings",
    "ar": "تراس خارجي جميل للتجمعات العائلية"
  },
  "capacity": 100,
  "images": [],
  "amenities": [
    "Outdoor seating",
    "Garden view",
    "BBQ area"
  ],
  "isActive": true
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Venue created successfully",
  "data": {
    // Created venue data
  }
}
```

---

### 4. Update Venue

**Endpoint:** `PUT /venues/:id`

**Access:** Admin only

---

### 5. Delete Venue

**Endpoint:** `DELETE /venues/:id`

**Access:** Admin only

---

## Menu Endpoints

Menu management (categories and items) is admin-only.

### Menu Categories

#### 1. Get All Menu Categories

**Endpoint:** `GET /menu-categories`

**Access:** Public

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Menu categories retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "694c464343e502e2ad244ffd",
      "name": {
        "en": "Appetizers",
        "ar": "المقبلات"
      },
      "slug": "appetizers",
      "description": {
        "en": "Start your meal with our delicious appetizers",
        "ar": "ابدأ وجبتك مع مقبلاتنا اللذيذة"
      },
      "image": "https://res.cloudinary.com/...",
      "displayOrder": 1,
      "isActive": true
    }
  ]
}
```

---

#### 2. Get Single Category

**Endpoint:** `GET /menu-categories/:idOrSlug`

**Access:** Public

**Response:** Returns category with all its menu items populated

---

#### 3. Create Category

**Endpoint:** `POST /menu-categories`

**Access:** Admin only

**Request Body:**
```json
{
  "name": {
    "en": "Main Courses",
    "ar": "الأطباق الرئيسية"
  },
  "slug": "main-courses",
  "description": {
    "en": "Our signature main dishes",
    "ar": "أطباقنا الرئيسية المميزة"
  },
  "image": "https://res.cloudinary.com/...",
  "displayOrder": 2,
  "isActive": true
}
```

---

#### 4. Update Category

**Endpoint:** `PUT /menu-categories/:id`

**Access:** Admin only

---

#### 5. Delete Category

**Endpoint:** `DELETE /menu-categories/:id`

**Access:** Admin only

---

### Menu Items

#### 1. Get All Menu Items

**Endpoint:** `GET /menu-items`

**Access:** Public

**Query Parameters:**
- `category` - Filter by category ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Menu items retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "694c464343e502e2ad244ffe",
      "name": {
        "en": "Hummus",
        "ar": "حمص"
      },
      "slug": "hummus",
      "description": {
        "en": "Traditional chickpea dip",
        "ar": "غموس الحمص التقليدي"
      },
      "category": {
        "_id": "694c464343e502e2ad244ffd",
        "name": {
          "en": "Appetizers",
          "ar": "المقبلات"
        }
      },
      "price": 150,
      "images": [
        "https://res.cloudinary.com/..."
      ],
      "allergens": ["sesame"],
      "isVegetarian": true,
      "isVegan": true,
      "isGlutenFree": true,
      "isAvailable": true,
      "displayOrder": 1
    }
  ]
}
```

---

#### 2. Get Single Item

**Endpoint:** `GET /menu-items/:idOrSlug`

**Access:** Public

---

#### 3. Create Menu Item

**Endpoint:** `POST /menu-items`

**Access:** Admin only

**Request Body:**
```json
{
  "name": {
    "en": "Grilled Chicken",
    "ar": "دجاج مشوي"
  },
  "slug": "grilled-chicken",
  "description": {
    "en": "Tender grilled chicken with herbs",
    "ar": "دجاج مشوي طري مع الأعشاب"
  },
  "category": "694c464343e502e2ad244ffd",
  "price": 850,
  "images": [],
  "allergens": [],
  "isVegetarian": false,
  "isVegan": false,
  "isGlutenFree": true,
  "isAvailable": true,
  "displayOrder": 1
}
```

---

#### 4. Update Menu Item

**Endpoint:** `PUT /menu-items/:id`

**Access:** Admin only

---

#### 5. Delete Menu Item

**Endpoint:** `DELETE /menu-items/:id`

**Access:** Admin only

---

## Inquiry Endpoints

Contact form submissions.

### 1. Create Inquiry

Submit a new inquiry/contact form (public).

**Endpoint:** `POST /inquiries`

**Access:** Public

**Request Body:**
```json
{
  "name": "Ahmad Khalil",
  "email": "ahmad@example.com",
  "phone": "+963 21 555 7777",
  "subject": "Membership Information",
  "message": "I would like to know more about membership options."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Inquiry submitted successfully. We will contact you soon.",
  "data": {
    "_id": "694c464343e502e2ad245000",
    "name": "Ahmad Khalil",
    "email": "ahmad@example.com",
    "phone": "+963 21 555 7777",
    "subject": "Membership Information",
    "message": "I would like to know more about membership options.",
    "isRead": false,
    "createdAt": "2025-12-25T18:30:00.000Z"
  }
}
```

---

### 2. Get All Inquiries

Get all inquiries (admin only).

**Endpoint:** `GET /inquiries`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Inquiries retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "694c464343e502e2ad245000",
      "name": "Ahmad Khalil",
      "email": "ahmad@example.com",
      "phone": "+963 21 555 7777",
      "subject": "Membership Information",
      "message": "I would like to know more about membership options.",
      "isRead": false,
      "createdAt": "2025-12-25T18:30:00.000Z"
    }
  ]
}
```

---

### 3. Get Single Inquiry

Get a specific inquiry (admin only, automatically marks as read).

**Endpoint:** `GET /inquiries/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Inquiry retrieved successfully",
  "data": {
    "_id": "694c464343e502e2ad245000",
    "name": "Ahmad Khalil",
    "email": "ahmad@example.com",
    "phone": "+963 21 555 7777",
    "subject": "Membership Information",
    "message": "I would like to know more about membership options.",
    "isRead": true,
    "createdAt": "2025-12-25T18:30:00.000Z",
    "updatedAt": "2025-12-25T18:35:00.000Z"
  }
}
```

---

### 4. Delete Inquiry

Delete an inquiry (admin only).

**Endpoint:** `DELETE /inquiries/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Inquiry deleted successfully",
  "data": {}
}
```

---

## Subscription Endpoints

Newsletter subscription management.

### 1. Subscribe

Subscribe to newsletter (public).

**Endpoint:** `POST /subscriptions/subscribe`

**Access:** Public

**Request Body:**
```json
{
  "email": "subscriber@example.com"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter",
  "data": {
    "_id": "694c464343e502e2ad245001",
    "email": "subscriber@example.com",
    "isActive": true,
    "createdAt": "2025-12-25T18:40:00.000Z"
  }
}
```

**Note:** If email already exists but was unsubscribed, it will be reactivated.

---

### 2. Unsubscribe

Unsubscribe from newsletter (public).

**Endpoint:** `POST /subscriptions/unsubscribe`

**Access:** Public

**Request Body:**
```json
{
  "email": "subscriber@example.com"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Successfully unsubscribed from newsletter",
  "data": {}
}
```

---

### 3. Get All Subscriptions

Get all newsletter subscriptions (admin only).

**Endpoint:** `GET /subscriptions`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Query Parameters:**
- `active` - Filter by active status (true/false)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Subscriptions retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "694c464343e502e2ad245001",
      "email": "subscriber1@example.com",
      "isActive": true,
      "createdAt": "2025-12-25T18:40:00.000Z"
    },
    {
      "_id": "694c464343e502e2ad245002",
      "email": "subscriber2@example.com",
      "isActive": false,
      "createdAt": "2025-12-24T10:00:00.000Z"
    }
  ]
}
```

---

### 4. Delete Subscription

Permanently delete a subscription (admin only).

**Endpoint:** `DELETE /subscriptions/:id`

**Access:** Admin only

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Subscription deleted successfully",
  "data": {}
}
```

---

## Upload Endpoints

Image upload functionality with Cloudinary integration.

See [UPLOAD_ENDPOINTS.md](./UPLOAD_ENDPOINTS.md) for detailed documentation.

### Quick Reference

#### Upload Single Image
**POST** `/upload/image` (Admin/Staff)

#### Upload Multiple Images
**POST** `/upload/images` (Admin/Staff)

#### Delete Image
**DELETE** `/upload/:publicId` (Admin only)

---

## Integration Guide

### Frontend Integration Example (Next.js)

#### 1. Create API Service Layer

```typescript
// lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const url = `${API_URL}${endpoint}`;

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include', // Include cookies
  };

  const response = await fetch(url, config);
  const data = await response.json();

  if (!data.success) {
    throw new Error(data.error?.message || 'API request failed');
  }

  return data;
}
```

---

#### 2. Authentication Service

```typescript
// services/auth.service.ts
import { apiFetch } from '@/lib/api';

export const authService = {
  async login(email: string, password: string) {
    return apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async logout() {
    return apiFetch('/auth/logout', {
      method: 'POST',
    });
  },

  async getMe() {
    return apiFetch('/auth/me');
  },

  async updateProfile(data: any) {
    return apiFetch('/auth/update-profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async changePassword(currentPassword: string, newPassword: string) {
    return apiFetch('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
};
```

---

#### 3. Facility Service

```typescript
// services/facility.service.ts
import { apiFetch } from '@/lib/api';

export const facilityService = {
  async getAll(params?: { type?: string; search?: string }) {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return apiFetch(`/facilities${queryString}`);
  },

  async getOne(idOrSlug: string) {
    return apiFetch(`/facilities/${idOrSlug}`);
  },

  async create(data: any, token: string) {
    return apiFetch('/facilities', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  },

  async update(id: string, data: any, token: string) {
    return apiFetch(`/facilities/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  },

  async delete(id: string, token: string) {
    return apiFetch(`/facilities/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};
```

---

#### 4. Contact Form Integration

```typescript
// components/ContactForm.tsx
'use client';

import { useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await apiFetch('/inquiries', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </button>
      {success && <p>Message sent successfully!</p>}
      {error && <p>Error: {error}</p>}
    </form>
  );
}
```

---

#### 5. Newsletter Subscription

```typescript
// components/NewsletterForm.tsx
'use client';

import { useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await apiFetch('/subscriptions/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setMessage('Successfully subscribed!');
      setEmail('');
    } catch (err: any) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubscribe}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Subscribing...' : 'Subscribe'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
```

---

#### 6. Image Upload Component

```typescript
// components/admin/ImageUpload.tsx
'use client';

import { useState } from 'react';

export default function ImageUpload({ token }: { token: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(
        'http://localhost:5000/api/v1/upload/image',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();
      if (data.success) {
        setImageUrl(data.data.url);
        alert('Image uploaded successfully!');
      }
    } catch (error) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <button onClick={handleUpload} disabled={!file || uploading}>
        {uploading ? 'Uploading...' : 'Upload Image'}
      </button>
      {imageUrl && <img src={imageUrl} alt="Uploaded" />}
    </div>
  );
}
```

---

### Environment Variables

Create a `.env.local` file in your Next.js project:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

For production:

```env
NEXT_PUBLIC_API_URL=https://api.afcaleppo.com/api/v1
```

---

### Testing with cURL

See examples throughout the documentation above. General pattern:

```bash
# 1. Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@afcaleppo.com","password":"Admin123!"}' \
  -c cookies.txt

# 2. Use token from response or cookies
TOKEN="your-access-token-here"

# 3. Make authenticated request
curl http://localhost:5000/api/v1/facilities \
  -H "Authorization: Bearer $TOKEN"

# Or use cookies
curl http://localhost:5000/api/v1/facilities \
  -b cookies.txt
```

---

## Rate Limiting

All API endpoints are rate-limited:
- **Limit:** 100 requests per 15 minutes per IP
- **Response when exceeded:**

```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again later"
}
```

**Headers:**
- `RateLimit-Limit`: Maximum requests allowed
- `RateLimit-Remaining`: Requests remaining
- `RateLimit-Reset`: Time when limit resets

---

## CORS Configuration

The API accepts requests from:
- Development: `http://localhost:3000`
- Production: Set via `CLIENT_URL` environment variable

Credentials (cookies) are supported.

---

## Testing Credentials

Default admin account (from seed data):
```
Email: admin@afcaleppo.com
Password: Admin123!
```

Default staff accounts:
```
# Padel Staff
Email: padel.staff@afcaleppo.com
Password: Staff123!

# Pool Staff
Email: pool.staff@afcaleppo.com
Password: Staff123!
```

---

## Support

For issues or questions:
- Check error messages and codes
- Review this documentation
- Contact: dev@afcaleppo.com

---

**Last Updated:** December 2025
**API Version:** 1.0
**Server:** Node.js + Express + MongoDB
