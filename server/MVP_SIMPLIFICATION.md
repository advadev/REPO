# MVP Simplification Summary

## Overview
The backend has been simplified for MVP to focus on core functionality for staff/admin only.

## What Was Removed
- ❌ Membership system (tiers, status, membership IDs)
- ❌ Member registration and email verification
- ❌ Password reset functionality (can add later)
- ❌ Email service (nodemailer - not needed for MVP)
- ❌ Complex subscription preferences
- ❌ Complex inquiry status tracking
- ❌ Refresh token rotation (using longer-lived tokens instead)

## Simplified Models

### User Model
**Removed:**
- membershipId, membershipStatus, membershipTier
- emailVerified, verificationToken
- resetPasswordToken, resetPasswordExpires
- preferences (language, notifications, newsletter)
- dateOfBirth, address

**Added:**
- `assignedFacility` - References the facility a staff member manages

**Kept:**
- email, password, firstName, lastName, phone, avatar
- role (admin/staff only - no 'member' role)
- lastLogin, isActive, timestamps

### Subscription Model
**Simplified to:**
- email (unique)
- isActive (boolean)
- timestamps

### Inquiry Model
**Simplified to:**
- name, email, phone, subject, message
- isRead (boolean - for admin to track)
- timestamps

## Authentication System

### Available Endpoints
```
POST   /api/v1/auth/login              - Login (admin/staff)
POST   /api/v1/auth/logout             - Logout (protected)
GET    /api/v1/auth/me                 - Get current user (protected, populates assignedFacility)
PUT    /api/v1/auth/update-profile     - Update profile (protected)
PUT    /api/v1/auth/change-password    - Change password (protected)
```

### Auth Middleware
- `protect` - Verify JWT token
- `authorize(...roles)` - Check user role (admin, staff)
- `checkFacilityAccess` - Ensure staff can only access their assigned facility

### JWT Configuration
- Access Token: 15 minutes expiry
- Refresh Token: 30 days expiry
- Both stored in HTTP-only cookies

## User Roles & Permissions

### Admin
- Full access to all facilities
- Can manage all resources
- No facility restrictions

### Staff
- Assigned to ONE specific facility
- Can only manage their assigned facility
- Use `checkFacilityAccess` middleware to enforce this

## Seed Data

### 3 Users Created:
1. **Admin** - Full access
   - Email: admin@afcaleppo.com
   - Password: Admin123!

2. **Padel Staff** - Manages Padel Courts
   - Email: padel.staff@afcaleppo.com
   - Password: Staff123!
   - Assigned to: Professional Padel Courts

3. **Pool Staff** - Manages Swimming Pool
   - Email: pool.staff@afcaleppo.com
   - Password: Staff123!
   - Assigned to: Olympic Swimming Pool

### Other Data:
- 2 Facilities (Padel, Pool)
- 1 Event
- 1 Venue (Restaurant)
- 1 Menu Category
- 2 Menu Items
- 1 Inquiry
- 2 Subscriptions

## Example Usage

### Login as Admin
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@afcaleppo.com","password":"Admin123!"}'
```

### Login as Staff
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"padel.staff@afcaleppo.com","password":"Staff123!"}'
```

### Get Current User (with populated facility)
```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Response includes populated assignedFacility:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "email": "padel.staff@afcaleppo.com",
    "firstName": "Ahmad",
    "lastName": "Hassan",
    "role": "staff",
    "assignedFacility": {
      "_id": "...",
      "name": {
        "en": "Professional Padel Courts",
        "ar": "ملاعب بادل احترافية"
      },
      "type": "padel",
      "slug": "padel-courts"
    }
  }
}
```

## Next Steps for MVP

1. **Phase 4**: Create CRUD endpoints for Facilities (admin/staff)
2. **Phase 5**: Create CRUD endpoints for Events (admin/staff)
3. **Phase 6**: Create CRUD endpoints for Venues/Menu (admin/staff)
4. **Phase 7**: Create public endpoints (view facilities, events, menu)
5. **Phase 8**: Create simple Inquiry/Subscription endpoints

## What Can Be Added Later

- Member registration and authentication
- Email verification and password reset
- Email notifications (nodemailer)
- Complex membership tiers and status
- Booking system for facilities
- Article/Blog system for SEO
- Offer/Promotions system
- Advanced permission system

## Benefits of This Approach

✅ **Simpler to develop and test**
✅ **Easier to maintain**
✅ **Faster to deploy MVP**
✅ **Can add complexity incrementally**
✅ **No risk of over-engineering**
✅ **Clear separation of concerns (admin/staff)**
