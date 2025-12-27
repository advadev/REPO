# API Quick Reference

Base URL: `http://localhost:5000/api/v1`

## Authentication Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/login` | Public | Login with email/password |
| POST | `/auth/logout` | Protected | Logout and clear cookies |
| GET | `/auth/me` | Protected | Get current user profile |
| PUT | `/auth/update-profile` | Protected | Update profile info |
| PUT | `/auth/change-password` | Protected | Change password |

## User Management (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/users` | Admin | Get all users |
| GET | `/users/:id` | Admin | Get single user |
| POST | `/users` | Admin | Create new staff user |
| PUT | `/users/:id` | Admin | Update user |
| DELETE | `/users/:id` | Admin | Delete user |

## Facilities

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/facilities` | Public | Get all facilities |
| GET | `/facilities/:idOrSlug` | Public | Get single facility |
| POST | `/facilities` | Admin | Create facility |
| PUT | `/facilities/:id` | Admin/Staff* | Update facility |
| DELETE | `/facilities/:id` | Admin | Delete facility |

*Staff can only update their assigned facility

## Events (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/events` | Public | Get all events |
| GET | `/events/:idOrSlug` | Public | Get single event |
| POST | `/events` | Admin | Create event |
| PUT | `/events/:id` | Admin | Update event |
| DELETE | `/events/:id` | Admin | Delete event |

## Venues (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/venues` | Public | Get all venues |
| GET | `/venues/:idOrSlug` | Public | Get single venue |
| POST | `/venues` | Admin | Create venue |
| PUT | `/venues/:id` | Admin | Update venue |
| DELETE | `/venues/:id` | Admin | Delete venue |

## Menu Categories (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/menu-categories` | Public | Get all categories |
| GET | `/menu-categories/:idOrSlug` | Public | Get single category with items |
| POST | `/menu-categories` | Admin | Create category |
| PUT | `/menu-categories/:id` | Admin | Update category |
| DELETE | `/menu-categories/:id` | Admin | Delete category |

## Menu Items (Admin Only)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/menu-items` | Public | Get all menu items |
| GET | `/menu-items/:idOrSlug` | Public | Get single item |
| POST | `/menu-items` | Admin | Create item |
| PUT | `/menu-items/:id` | Admin | Update item |
| DELETE | `/menu-items/:id` | Admin | Delete item |

## Inquiries (Contact Form)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/inquiries` | Public | Submit inquiry |
| GET | `/inquiries` | Admin | Get all inquiries |
| GET | `/inquiries/:id` | Admin | Get single inquiry (marks as read) |
| DELETE | `/inquiries/:id` | Admin | Delete inquiry |

## Subscriptions (Newsletter)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/subscriptions/subscribe` | Public | Subscribe to newsletter |
| POST | `/subscriptions/unsubscribe` | Public | Unsubscribe from newsletter |
| GET | `/subscriptions` | Admin | Get all subscriptions |
| DELETE | `/subscriptions/:id` | Admin | Delete subscription |

## Image Upload

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/upload/image` | Admin/Staff | Upload single image |
| POST | `/upload/images` | Admin/Staff | Upload multiple images (max 10) |
| DELETE | `/upload/:publicId` | Admin | Delete image from Cloudinary |

---

## Quick Start Examples

### 1. Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@afcaleppo.com","password":"Admin123!"}'
```

### 2. Get Facilities
```bash
curl http://localhost:5000/api/v1/facilities
```

### 3. Get Facilities (Filtered)
```bash
curl "http://localhost:5000/api/v1/facilities?type=padel"
curl "http://localhost:5000/api/v1/facilities?search=pool"
```

### 4. Create Facility (Authenticated)
```bash
curl -X POST http://localhost:5000/api/v1/facilities \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "cafe",
    "name": {"en": "Club Cafe", "ar": "مقهى النادي"},
    "slug": "club-cafe",
    "description": {"en": "Cozy cafe", "ar": "مقهى مريح"},
    "pricing": {"en": "50-200 SP", "ar": "50-200 ل.س"},
    "operatingHours": {"en": "8 AM - 10 PM", "ar": "8 ص - 10 م"},
    "amenities": ["WiFi", "Outdoor seating"],
    "images": []
  }'
```

### 5. Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/v1/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ahmad Khalil",
    "email": "ahmad@example.com",
    "phone": "+963 21 555 7777",
    "subject": "General Inquiry",
    "message": "I would like more information."
  }'
```

### 6. Subscribe to Newsletter
```bash
curl -X POST http://localhost:5000/api/v1/subscriptions/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com"}'
```

### 7. Upload Image
```bash
curl -X POST http://localhost:5000/api/v1/upload/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "image=@/path/to/image.jpg"
```

---

## Common Query Parameters

### Facilities
- `type` - Filter by type (padel, cafe, restaurant, pool, gym, spa, playground, library, cinema, other)
- `search` - Search in name/description (EN/AR)

### Events
- `category` - Filter by category (tournament, workshop, gala, family, sports, cultural)
- `upcoming` - Show only future events (true/false)

### Menu Items
- `category` - Filter by category ID

### Subscriptions
- `active` - Filter by active status (true/false)

---

## Authentication

Include token in requests:

**Option 1: Header**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Option 2: Cookie**
```bash
# Save cookies during login
curl -c cookies.txt ...

# Use cookies in subsequent requests
curl -b cookies.txt ...
```

---

## Response Format

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "stack": "..." // development only
  }
}
```

---

## Default Test Accounts

**Admin:**
- Email: `admin@afcaleppo.com`
- Password: `Admin123!`

**Staff (Padel):**
- Email: `padel.staff@afcaleppo.com`
- Password: `Staff123!`

**Staff (Pool):**
- Email: `pool.staff@afcaleppo.com`
- Password: `Staff123!`

---

## Rate Limiting

- **Limit:** 100 requests per 15 minutes per IP
- **Applies to:** All `/api/*` routes
- **Response:** 429 Too Many Requests

---

## CORS

**Allowed Origins:**
- Development: `http://localhost:3000`
- Production: Set via `CLIENT_URL` env variable

**Credentials:** Enabled (cookies supported)

---

## Content-Type

**Standard Requests:**
```
Content-Type: application/json
```

**File Uploads:**
```
Content-Type: multipart/form-data
```

---

For detailed documentation with full request/response examples, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
