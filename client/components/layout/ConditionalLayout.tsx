'use client';

import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { Footer } from './Footer';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Routes that should not show header/footer
  const isAdminRoute = pathname?.includes('/admin') || pathname?.includes('/dashboard');
  const isLoginRoute = pathname?.includes('/login');
  const hideLayout = isAdminRoute || isLoginRoute;

  if (hideLayout) {
    // Admin, dashboard, and login routes: no header/footer
    return <main className="min-h-screen">{children}</main>;
  }

  // Public routes: with header/footer
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
