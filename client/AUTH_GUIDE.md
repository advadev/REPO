# Authentication & Protected Routes Guide

Complete guide for using authentication and role-based access control in the American Family Club application.

---

## 🔐 Authentication System Overview

The authentication system uses:
- **JWT Tokens** (Access + Refresh tokens)
- **React Context** for global auth state
- **localStorage** for token persistence
- **HTTP-only cookies** for refresh tokens
- **Protected Route** wrappers for page-level protection
- **Role Guards** for component-level protection

---

## 📁 File Structure

```
client/
├── app/[locale]/
│   ├── login/page.tsx          # Login page
│   ├── dashboard/page.tsx      # Protected dashboard (all authenticated users)
│   ├── profile/page.tsx        # Protected profile page
│   └── admin/page.tsx          # Admin-only page
├── components/auth/
│   ├── ProtectedRoute.tsx      # Page-level auth wrapper
│   ├── RoleGuard.tsx           # Component-level role guard
│   └── index.ts                # Exports
├── lib/
│   ├── contexts/AuthContext.tsx # Global auth state
│   └── services/auth.service.ts # Auth API calls
```

---

## 🚀 Quick Start

### 1. Login Page

Already created at `/login`. Features:
- Email and password fields
- Show/hide password toggle
- Error handling
- Demo credentials display
- Redirects to dashboard after login
- Prevents access if already logged in

**Demo Accounts:**
- Admin: `admin@afcaleppo.com` / `Admin123!`
- Staff: `staff@afcaleppo.com` / `Staff123!`

### 2. Using the Auth Context

Access authentication state anywhere in your app:

```tsx
import { useAuth } from '@/lib/contexts/AuthContext';

function MyComponent() {
  const { user, loading, isAuthenticated, login, logout, refreshUser } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Not logged in</p>;

  return (
    <div>
      <p>Welcome, {user.firstName}!</p>
      <p>Role: {user.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

**Available properties:**
- `user` - Current user object or null
- `loading` - Boolean indicating auth check in progress
- `isAuthenticated` - Boolean shortcut for `!!user`
- `login(credentials)` - Function to log in
- `logout()` - Function to log out
- `refreshUser()` - Function to refresh user data

---

## 🛡️ Protecting Pages

### Basic Protection (Any Authenticated User)

Wrap your page component with `ProtectedRoute`:

```tsx
'use client';

import { ProtectedRoute } from '@/components/auth';

function MyProtectedPage() {
  return <div>Protected content</div>;
}

export default function Page() {
  return (
    <ProtectedRoute>
      <MyProtectedPage />
    </ProtectedRoute>
  );
}
```

**What happens:**
- Unauthenticated users → Redirected to `/login`
- Authenticated users → See the content
- Loading state shown while checking auth

### Role-Based Protection (Admin Only)

Require specific role for page access:

```tsx
export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminContent />
    </ProtectedRoute>
  );
}
```

**What happens:**
- Unauthenticated → Redirected to `/login`
- Staff user → Redirected to `/dashboard`
- Admin user → See the content

### Custom Redirect

Specify custom redirect location:

```tsx
<ProtectedRoute requiredRole="admin" redirectTo="/unauthorized">
  <AdminContent />
</ProtectedRoute>
```

---

## 🎯 Component-Level Role Guards

Use `RoleGuard` to show/hide UI elements based on role:

### Basic Usage

```tsx
import { RoleGuard } from '@/components/auth';

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      {/* Only admins see this */}
      <RoleGuard allowedRoles={['admin']}>
        <button>Delete All Data</button>
      </RoleGuard>

      {/* Both admin and staff see this */}
      <RoleGuard allowedRoles={['admin', 'staff']}>
        <button>View Reports</button>
      </RoleGuard>
    </div>
  );
}
```

### With Fallback

Show alternative content for unauthorized users:

```tsx
<RoleGuard
  allowedRoles={['admin']}
  fallback={<p>Admin access required</p>}
>
  <AdminPanel />
</RoleGuard>
```

---

## 🪝 Role Check Hooks

For conditional logic in components:

```tsx
import { useRoleCheck, isAdmin, isStaff } from '@/components/auth';
import { useAuth } from '@/lib/contexts/AuthContext';

function MyComponent() {
  const { user } = useAuth();
  const canDelete = useRoleCheck(['admin']);

  // Using utility functions
  if (isAdmin(user)) {
    // Admin-specific logic
  }

  if (isStaff(user)) {
    // Staff-specific logic
  }

  return (
    <div>
      {canDelete && <button>Delete</button>}
    </div>
  );
}
```

**Available utilities:**
- `useRoleCheck(['admin', 'staff'])` - Hook returning boolean
- `isAdmin(user)` - Check if user is admin
- `isStaff(user)` - Check if user is staff
- `hasRole(user, 'admin')` - Check specific role

---

## 📄 Example Pages

### 1. Dashboard (All Authenticated Users)

**Path:** `/dashboard`

Features:
- Stats cards with role-specific data
- Quick action links
- Admin-only section (using RoleGuard)
- Staff-only section (using RoleGuard)
- Logout button

### 2. Profile Page (All Authenticated Users)

**Path:** `/profile`

Features:
- View account information
- Edit profile (name, phone)
- Change password
- Role badge
- Member since date

### 3. Admin Page (Admin Only)

**Path:** `/admin`

Features:
- Admin dashboard with sections
- Quick stats
- Links to admin tools
- Automatically redirects staff to `/dashboard`

---

## 🔄 Auth Flow

### Login Flow

```
1. User visits /login
2. Enters credentials
3. Calls login({ email, password })
4. AuthContext:
   - Calls authService.login()
   - Stores access token in localStorage
   - Sets user in state
5. Redirects to /dashboard
```

### Protected Page Flow

```
1. User visits /dashboard
2. ProtectedRoute component:
   - Checks loading state
   - Checks if user exists
   - If no user → redirect to /login
   - If user exists → render content
3. User sees dashboard
```

### Role Check Flow

```
1. User visits /admin (admin-only)
2. ProtectedRoute component:
   - Checks if user exists
   - Checks if user.role === 'admin'
   - If staff → redirect to /dashboard
   - If admin → render content
```

### Logout Flow

```
1. User clicks logout
2. Calls logout()
3. AuthContext:
   - Calls authService.logout()
   - Removes token from localStorage
   - Clears user from state
4. Redirects to /login
```

---

## 🛠️ API Integration

### Auth Service Methods

Located in `lib/services/auth.service.ts`:

```typescript
// Login
await authService.login({ email, password });

// Logout
await authService.logout();

// Get current user
const user = await authService.getCurrentUser();

// Update profile
await authService.updateProfile({ firstName, lastName, phone });

// Change password
await authService.changePassword({ currentPassword, newPassword });

// Check if authenticated
const isAuth = authService.isAuthenticated();

// Get token
const token = authService.getAccessToken();
```

---

## 📋 User Object Structure

```typescript
interface User {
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
```

---

## ⚙️ Configuration

### Environment Variables

Required in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### Token Storage

- **Access Token:** localStorage (`accessToken`)
- **Refresh Token:** HTTP-only cookie (automatic)

---

## 🎨 Styling

All auth pages use the American Family Club design system:

**Colors:**
- Primary: Forest (dark green)
- Accent: Sage (light green)
- Background: Cream
- Text: Forest

**Components:**
- Rounded corners (2xl, 3xl)
- Shadows for depth
- Smooth animations with Framer Motion
- Responsive design
- Bilingual support (English/Arabic)

---

## 🌍 Internationalization

All auth pages support Arabic and English:

```tsx
import { useLocale } from 'next-intl';

function MyComponent() {
  const locale = useLocale();

  return (
    <p>{locale === 'ar' ? 'مرحباً' : 'Hello'}</p>
  );
}
```

---

## 🚨 Error Handling

### Login Errors

```tsx
try {
  await login({ email, password });
} catch (error: any) {
  // Error message from API
  toast.error(error.message);
}
```

### Protected Route Errors

- **Not authenticated:** Automatic redirect to `/login`
- **Insufficient permissions:** Redirect to `/dashboard`
- **Loading state:** Shows spinner

---

## 📊 Common Patterns

### 1. Logout Button

```tsx
import { useAuth } from '@/lib/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

function LogoutButton() {
  const { logout } = useAuth();
  const router = useRouter();
  const locale = useLocale();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      router.push(`/${locale}/login`);
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

### 2. User Menu

```tsx
function UserMenu() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div>
      <p>{user.fullName}</p>
      <p>{user.role}</p>
      <Link href="/profile">Profile</Link>
      <Link href="/dashboard">Dashboard</Link>
      <LogoutButton />
    </div>
  );
}
```

### 3. Conditional Navigation

```tsx
function Navigation() {
  const { user } = useAuth();

  return (
    <nav>
      <Link href="/">Home</Link>
      {!user ? (
        <Link href="/login">Login</Link>
      ) : (
        <>
          <Link href="/dashboard">Dashboard</Link>
          {user.role === 'admin' && <Link href="/admin">Admin</Link>}
        </>
      )}
    </nav>
  );
}
```

---

## 🔒 Security Best Practices

1. **Never store sensitive data in localStorage**
   - Only access token (which expires)
   - Refresh token in HTTP-only cookie

2. **Always validate on backend**
   - Frontend checks are for UX only
   - Backend must verify permissions

3. **Use HTTPS in production**
   - Required for secure cookies
   - Prevents token interception

4. **Implement token refresh**
   - Already handled by backend
   - Frontend automatically includes refresh cookie

5. **Handle expired tokens**
   - Backend returns 401
   - Frontend redirects to login

---

## 📝 Next Steps

1. **Build Admin Pages:**
   - `/admin/facilities` - Manage facilities
   - `/admin/events` - Manage events
   - `/admin/users` - Manage users
   - `/admin/inquiries` - View inquiries

2. **Build Staff Pages:**
   - `/staff/events` - View events
   - `/staff/inquiries` - View inquiries

3. **Add Features:**
   - Forgot password
   - Email verification
   - Two-factor authentication
   - Session management

4. **Improve UX:**
   - Remember me checkbox
   - Auto-logout on inactivity
   - Session timeout warnings

---

## 🐛 Troubleshooting

### "Redirecting to login constantly"

**Cause:** Token not being stored or invalid

**Fix:**
1. Check localStorage for `accessToken`
2. Verify token is valid (not expired)
3. Check backend is returning token correctly

### "Role guard not working"

**Cause:** User object not loaded or role mismatch

**Fix:**
1. Verify `user` object exists in AuthContext
2. Check `user.role` value
3. Ensure allowed roles match exactly

### "Profile update not reflecting"

**Cause:** User state not refreshed after update

**Fix:**
```tsx
await authService.updateProfile(data);
await refreshUser(); // Important!
```

---

## ✅ Checklist

- [x] Login page created
- [x] ProtectedRoute wrapper created
- [x] RoleGuard component created
- [x] Dashboard page created
- [x] Profile page created
- [x] Admin page created
- [x] AuthContext integrated in layout
- [x] Bilingual support
- [x] Error handling
- [x] Loading states
- [ ] Forgot password
- [ ] Email verification
- [ ] Admin CRUD pages
- [ ] Staff pages

---

**Authentication system is now fully functional!** 🎉

Users can login, access protected routes, and role-based content works perfectly.
