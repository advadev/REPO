# Frontend-Backend Integration Guide

## Overview

This guide documents the integration between the Next.js frontend and Express/MongoDB backend for the American Family Club project.

## Current Status

### ✅ Completed

1. **API Client Setup**
   - Created `/lib/api.ts` with generic HTTP methods (GET, POST, PUT, DELETE)
   - Properly handles backend response format (`{success, message, data}`)
   - Includes authentication headers (Bearer token)
   - Includes cookie credentials for refresh tokens
   - Image upload functionality (single/multiple)

2. **Type Definitions**
   - Updated `/types/index.ts` to match backend models exactly
   - Added all necessary form data types
   - Bilingual support for all content types

3. **Service Layer** (`/lib/services/`)
   - ✅ `auth.service.ts` - Authentication (login, logout, profile, password)
   - ✅ `facility.service.ts` - Facilities CRUD
   - ✅ `event.service.ts` - Events CRUD
   - ✅ `menu.service.ts` - Menu categories & items CRUD
   - ✅ `venue.service.ts` - Venues CRUD
   - ✅ `inquiry.service.ts` - Contact form submissions
   - ✅ `subscription.service.ts` - Newsletter subscriptions
   - ✅ `user.service.ts` - User management (admin)

4. **Authentication Context**
   - Created `/lib/contexts/AuthContext.tsx`
   - Provides auth state globally
   - Handles login/logout
   - Persists access tokens in localStorage

5. **React Query Hooks**
   - ✅ `/hooks/useFacilities.ts` - Updated to use backend API

### 🚧 In Progress / Pending

6. **Remaining Hooks to Create/Update**
   - ⏳ `useEvents.ts` - Events hooks
   - ⏳ `useMenu.ts` - Menu hooks
   - ⏳ `useVenues.ts` - Venues hooks
   - ⏳ `useInquiries.ts` - Inquiry hooks (contact form)
   - ⏳ `useSubscriptions.ts` - Subscription hooks (newsletter)
   - ⏳ `useUsers.ts` - User management hooks (admin)
   - ⏳ `useAuth.ts` - May already exist, needs verification

7. **Component Updates Needed**
   - ⏳ Contact form component - Connect to inquiry service
   - ⏳ Newsletter component - Connect to subscription service
   - ⏳ Events page components - Connect to event service
   - ⏳ Menu page components - Connect to menu service

8. **Testing**
   - ⏳ Test facility pages with real backend data
   - ⏳ Test events pages
   - ⏳ Test menu pages
   - ⏳ Test contact form submission
   - ⏳ Test newsletter subscription

---

## Integration Steps

### Step 1: Environment Variables

Already configured in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### Step 2: Install Dependencies (if needed)

The frontend already has:
- `@tanstack/react-query` - Data fetching/caching
- `next-intl` - Internationalization

### Step 3: Setup Authentication Provider

Add `AuthProvider` to the root layout:

**File:** `app/[locale]/layout.tsx`

```tsx
import { AuthProvider } from '@/lib/contexts/AuthContext';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

### Step 4: Create Missing Hooks

#### Events Hook (`hooks/useEvents.ts`)

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { eventService } from '@/lib/services';
import type { Event, EventFormData, EventCategory } from '@/types';

export function useEvents(category?: EventCategory, upcoming?: boolean) {
  return useQuery({
    queryKey: ['events', category, upcoming],
    queryFn: () => eventService.getAll({ category, upcoming }),
  });
}

export function useEvent(id: string) {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => eventService.getById(id),
    enabled: !!id,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EventFormData) => eventService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EventFormData> }) =>
      eventService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => eventService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}
```

#### Menu Hook (`hooks/useMenu.ts`)

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { menuService } from '@/lib/services';
import type { MenuCategory, MenuItem, MenuCategoryFormData, MenuItemFormData } from '@/types';

// Categories
export function useMenuCategories() {
  return useQuery({
    queryKey: ['menu-categories'],
    queryFn: () => menuService.categories.getAll(),
  });
}

export function useMenuCategory(id: string) {
  return useQuery({
    queryKey: ['menu-category', id],
    queryFn: () => menuService.categories.getById(id),
    enabled: !!id,
  });
}

export function useCreateMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MenuCategoryFormData) => menuService.categories.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

export function useUpdateMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MenuCategoryFormData> }) =>
      menuService.categories.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

export function useDeleteMenuCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuService.categories.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
    },
  });
}

// Items
export function useMenuItems(categoryId?: string) {
  return useQuery({
    queryKey: ['menu-items', categoryId],
    queryFn: () => menuService.items.getAll(categoryId),
  });
}

export function useMenuItem(id: string) {
  return useQuery({
    queryKey: ['menu-item', id],
    queryFn: () => menuService.items.getById(id),
    enabled: !!id,
  });
}

export function useCreateMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MenuItemFormData) => menuService.items.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}

export function useUpdateMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MenuItemFormData> }) =>
      menuService.items.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}

export function useDeleteMenuItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuService.items.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
    },
  });
}
```

### Step 5: Update Contact Form

Find the contact form component and update it to use the inquiry service:

```typescript
'use client';

import { useState } from 'react';
import { inquiryService } from '@/lib/services';
import type { InquiryFormData } from '@/types';

export function ContactForm() {
  const [formData, setFormData] = useState<InquiryFormData>({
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
      await inquiryService.submit(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setError(err.message || 'Failed to submit inquiry');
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
      {success && <p className="success">Message sent successfully!</p>}
      {error && <p className="error">{error}</p>}
    </form>
  );
}
```

### Step 6: Update Newsletter Component

```typescript
'use client';

import { useState } from 'react';
import { subscriptionService } from '@/lib/services';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await subscriptionService.subscribe({ email });
      setSuccess(true);
      setMessage('Successfully subscribed to newsletter!');
      setEmail('');
    } catch (err: any) {
      setSuccess(false);
      setMessage(err.message || 'Failed to subscribe');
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
      {message && (
        <p className={success ? 'success' : 'error'}>{message}</p>
      )}
    </form>
  );
}
```

---

## Testing the Integration

### 1. Start Both Servers

**Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Frontend:**
```bash
cd client
npm run dev
# Client runs on http://localhost:3000
```

### 2. Test Facilities Page

1. Navigate to `http://localhost:3000/en/facilities`
2. Should fetch real data from backend API
3. Check browser console for any errors
4. Check Network tab to see API requests

### 3. Test Contact Form

1. Navigate to contact page
2. Fill out and submit form
3. Check backend database for new inquiry

### 4. Test Newsletter

1. Find newsletter form (likely in footer)
2. Enter email and subscribe
3. Check backend database for new subscription

---

## Common Issues & Solutions

### CORS Errors

**Error:** `Access to fetch has been blocked by CORS policy`

**Solution:** Make sure backend CORS is configured for `http://localhost:3000`:

```javascript
// server/src/app.js
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
};
app.use(cors(corsOptions));
```

### Authentication Token Issues

**Error:** `Not authorized to access this route`

**Solution:** Check if token is being set and sent:

```javascript
// In browser console:
localStorage.getItem('accessToken')

// Should return a JWT token, if null, user needs to login
```

### API URL Issues

**Error:** `Failed to fetch` or `Network request failed`

**Solution:** Verify API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### Type Errors

**Error:** TypeScript type mismatches

**Solution:** Make sure frontend types match backend models exactly. Check:
- Field names
- Optional vs required fields
- Enum values

---

## API Endpoints Reference

All endpoints are relative to `http://localhost:5000/api/v1`:

### Public Endpoints (No Auth Required)

- `GET /facilities` - Get all facilities
- `GET /facilities/:idOrSlug` - Get facility details
- `GET /events` - Get all events
- `GET /events/:idOrSlug` - Get event details
- `GET /venues` - Get all venues
- `GET /menu-categories` - Get menu categories
- `GET /menu-items` - Get menu items
- `POST /inquiries` - Submit contact form
- `POST /subscriptions/subscribe` - Subscribe to newsletter
- `POST /subscriptions/unsubscribe` - Unsubscribe

### Protected Endpoints (Auth Required)

- `POST /auth/login` - Login
- `POST /auth/logout` - Logout
- `GET /auth/me` - Get current user
- `PUT /auth/update-profile` - Update profile
- `PUT /auth/change-password` - Change password

### Admin Only Endpoints

- All `POST`, `PUT`, `DELETE` for facilities, events, venues, menu
- `GET /inquiries` - List inquiries
- `GET /subscriptions` - List subscriptions
- User management endpoints

---

## Next Steps

1. ✅ Create remaining hooks (events, menu, venues, etc.)
2. ✅ Update contact form component
3. ✅ Update newsletter component
4. ⏳ Test all pages with real backend data
5. ⏳ Build admin dashboard (optional for MVP)
6. ⏳ Add loading states and error handling throughout
7. ⏳ Add authentication UI (login page, protected routes)
8. ⏳ Deploy both frontend and backend

---

## Resources

- **Backend API Docs:** `server/API_DOCUMENTATION.md`
- **Quick Reference:** `server/API_QUICK_REFERENCE.md`
- **Postman Collection:** `server/postman_collection.json`

---

**Last Updated:** December 26, 2025
