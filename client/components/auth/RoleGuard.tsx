'use client';

import { useAuth } from '@/lib/contexts/AuthContext';
import { useLocale } from 'next-intl';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: ('admin' | 'staff')[];
  fallback?: React.ReactNode;
}

/**
 * RoleGuard Component
 *
 * Conditionally renders content based on user role.
 * Useful for hiding UI elements based on permissions.
 *
 * Usage:
 * <RoleGuard allowedRoles={['admin']}>
 *   <AdminOnlyButton />
 * </RoleGuard>
 *
 * <RoleGuard allowedRoles={['admin', 'staff']} fallback={<p>Access Denied</p>}>
 *   <StaffAndAdminContent />
 * </RoleGuard>
 */
export function RoleGuard({ children, allowedRoles, fallback = null }: RoleGuardProps) {
  const { user } = useAuth();
  const locale = useLocale();

  // If not logged in, don't render
  if (!user) {
    return <>{fallback}</>;
  }

  // Check if user's role is in the allowed roles
  if (!allowedRoles.includes(user.role)) {
    return <>{fallback}</>;
  }

  // User has required role
  return <>{children}</>;
}

/**
 * Hook version for conditional logic in components
 */
export function useRoleCheck(allowedRoles: ('admin' | 'staff')[]) {
  const { user } = useAuth();

  if (!user) return false;

  return allowedRoles.includes(user.role);
}

/**
 * Utility function to check if user has specific role
 */
export function hasRole(user: any, role: 'admin' | 'staff') {
  return user?.role === role;
}

/**
 * Utility function to check if user is admin
 */
export function isAdmin(user: any) {
  return user?.role === 'admin';
}

/**
 * Utility function to check if user is staff
 */
export function isStaff(user: any) {
  return user?.role === 'staff';
}
