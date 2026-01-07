'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useAuth } from '@/lib/contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'staff';
  redirectTo?: string;
}

/**
 * ProtectedRoute Component
 *
 * Wraps pages that require authentication.
 * Redirects to login if not authenticated.
 * Optionally checks for specific roles.
 *
 * Usage:
 * <ProtectedRoute>
 *   <YourComponent />
 * </ProtectedRoute>
 *
 * <ProtectedRoute requiredRole="admin">
 *   <AdminOnlyComponent />
 * </ProtectedRoute>
 */
export function ProtectedRoute({
  children,
  requiredRole,
  redirectTo
}: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const locale = useLocale();

  useEffect(() => {
    if (!loading) {
      // Not authenticated - redirect to login
      if (!user) {
        const returnUrl = encodeURIComponent(window.location.pathname);
        router.push(`/${locale}/login?returnUrl=${returnUrl}`);
        return;
      }

      // Check role if required
      if (requiredRole && user.role !== requiredRole) {
        // If staff trying to access admin page, redirect to their dashboard
        if (user.role === 'staff' && requiredRole === 'admin') {
          router.push(`/${locale}/dashboard`);
          return;
        }

        // Custom redirect if specified
        if (redirectTo) {
          router.push(redirectTo);
          return;
        }
      }
    }
  }, [user, loading, requiredRole, redirectTo, router, locale]);

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-forest-600 animate-spin mx-auto mb-4" />
          <p className="text-forest-700 font-medium">
            {locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  // Don't render anything while redirecting
  if (!user) {
    return null;
  }

  // Check role authorization
  if (requiredRole && user.role !== requiredRole) {
    return null;
  }

  // User is authenticated and authorized
  return <>{children}</>;
}
