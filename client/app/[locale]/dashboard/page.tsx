'use client';

import { useEffect } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

function DashboardRedirect() {
  const locale = useLocale();
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new admin dashboard
    router.replace(`/${locale}/admin`);
  }, [locale, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-cream-50 animate-spin mx-auto mb-4" />
        <p className="text-cream-200 text-lg">
          {locale === 'ar' ? 'جارٍ التحويل...' : 'Redirecting...'}
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardRedirect />
    </ProtectedRoute>
  );
}
