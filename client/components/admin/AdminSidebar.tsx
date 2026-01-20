'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  Calendar,
  UtensilsCrossed,
  Users,
  Mail,
  Bell,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  User,
  DollarSign,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '@/lib/contexts/AuthContext';
import { toast } from 'sonner';

interface NavItem {
  label: { en: string; ar: string };
  href: string;
  icon: React.ElementType;
  badge?: number;
  adminOnly?: boolean;
  staffOnly?: boolean;
}

const allNavItems: NavItem[] = [
  {
    label: { en: 'Dashboard', ar: 'لوحة التحكم' },
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    label: { en: 'My Facilities', ar: 'مرافقي' },
    href: '/admin/my-facilities',
    icon: Building2,
    staffOnly: true,
  },
  {
    label: { en: 'My Menus', ar: 'قوائمي' },
    href: '/admin/my-menus',
    icon: UtensilsCrossed,
    staffOnly: true,
  },
  {
    label: { en: 'Facilities', ar: 'المرافق' },
    href: '/admin/facilities',
    icon: Building2,
    adminOnly: true,
  },
  {
    label: { en: 'Events', ar: 'الفعاليات' },
    href: '/admin/events',
    icon: Calendar,
    adminOnly: true,
  },
  {
    label: { en: 'Menus', ar: 'القوائم' },
    href: '/admin/menus',
    icon: UtensilsCrossed,
    adminOnly: true,
  },
  {
    label: { en: 'Articles', ar: 'المقالات' },
    href: '/admin/articles',
    icon: BookOpen,
    adminOnly: true,
  },
  {
    label: { en: 'Users', ar: 'المستخدمين' },
    href: '/admin/users',
    icon: Users,
    adminOnly: true,
  },
  {
    label: { en: 'Inquiries', ar: 'الاستفسارات' },
    href: '/admin/inquiries',
    icon: Mail,
    adminOnly: true,
  },
  {
    label: { en: 'Subscriptions', ar: 'الاشتراكات' },
    href: '/admin/subscriptions',
    icon: Bell,
    adminOnly: true,
  },
  {
    label: { en: 'Cash Income', ar: 'الإيرادات اليومية' },
    href: '/admin/cash-income',
    icon: DollarSign,
  },
  {
    label: { en: 'Reports', ar: 'التقارير' },
    href: '/admin/reports',
    icon: FileText,
    adminOnly: true,
  },
  {
    label: { en: 'Settings', ar: 'الإعدادات' },
    href: '/admin/settings',
    icon: Settings,
    adminOnly: true,
  },
];

export function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const { user, logout } = useAuth();

  // Filter nav items based on user role
  const navItems = allNavItems.filter(item => {
    // Hide adminOnly items from non-admin users
    if (item.adminOnly && user?.role !== 'admin') {
      return false;
    }
    // Hide staffOnly items from admin users
    if (item.staffOnly && user?.role === 'admin') {
      return false;
    }
    return true;
  }).map(item => {
    // Update dashboard link for staff
    if (item.href === '/admin' && user?.role === 'staff') {
      return { ...item, href: '/dashboard' };
    }
    return item;
  });

  const handleLogout = async () => {
    try {
      await logout();
      toast.success(locale === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشل تسجيل الخروج' : 'Logout failed');
    }
  };

  const isActiveRoute = (href: string) => {
    // Dashboard should only be active on exact match
    if (href === '/admin') {
      return pathname === `/${locale}/admin`;
    }
    return pathname?.startsWith(`/${locale}${href}`);
  };

  // Desktop Sidebar
  const DesktopSidebar = () => (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="hidden lg:flex flex-col h-screen bg-gradient-to-b from-forest-900 via-forest-800 to-forest-900 border-r border-cream-200/10 fixed left-0 top-0 z-40"
    >
      {/* Header */}
      <div className="p-6 border-b border-cream-200/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="font-display text-2xl font-bold text-cream-50">AFC</h2>
              <p className="text-xs text-cream-300">{locale === 'ar' ? 'لوحة التحكم' : 'Admin Panel'}</p>
            </motion.div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl bg-forest-700/50 hover:bg-forest-700 text-cream-200 hover:text-cream-50 transition-all"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* User Info */}
      {user && (
        <div className="p-4 border-b border-cream-200/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="overflow-hidden"
              >
                <p className="text-sm font-semibold text-cream-50 truncate">
                  {user.fullName || user.firstName}
                </p>
                <p className="text-xs text-cream-300 truncate">
                  {user.role === 'admin' ? (locale === 'ar' ? 'مدير' : 'Admin') : (locale === 'ar' ? 'موظف' : 'Staff')}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveRoute(item.href);

          return (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className={`
                group relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all
                ${isActive
                  ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                  : 'text-cream-200 hover:bg-forest-700/50 hover:text-cream-50'
                }
              `}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-sage-400'}`} />
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-medium text-sm"
                >
                  {item.label[locale as 'en' | 'ar']}
                </motion.span>
              )}
              {item.badge !== undefined && item.badge > 0 && !isCollapsed && (
                <span className="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-3 border-t border-cream-200/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-cream-200 hover:bg-red-600/20 hover:text-red-400 transition-all group"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-medium text-sm"
            >
              {locale === 'ar' ? 'تسجيل الخروج' : 'Logout'}
            </motion.span>
          )}
        </button>
      </div>
    </motion.aside>
  );

  // Mobile Sidebar
  const MobileSidebar = () => (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-forest-900 to-forest-800 border-b border-cream-200/10 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 rounded-xl bg-forest-700/50 hover:bg-forest-700 text-cream-200 hover:text-cream-50 transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="font-display text-xl font-bold text-cream-50">AFC Admin</h2>
        </div>
        {user && (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-80 bg-gradient-to-b from-forest-900 via-forest-800 to-forest-900 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-cream-200/10 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-cream-50">AFC</h2>
                  <p className="text-xs text-cream-300">{locale === 'ar' ? 'لوحة التحكم' : 'Admin Panel'}</p>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-xl bg-forest-700/50 hover:bg-forest-700 text-cream-200 hover:text-cream-50 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Info */}
              {user && (
                <div className="p-4 border-b border-cream-200/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-cream-50 truncate">
                        {user.fullName || user.firstName}
                      </p>
                      <p className="text-xs text-cream-300 truncate">{user.email}</p>
                      <p className="text-xs text-sage-400">
                        {user.role === 'admin' ? (locale === 'ar' ? 'مدير' : 'Admin') : (locale === 'ar' ? 'موظف' : 'Staff')}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = isActiveRoute(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={`/${locale}${item.href}`}
                      onClick={() => setIsMobileOpen(false)}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                        ${isActive
                          ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/20'
                          : 'text-cream-200 hover:bg-forest-700/50 hover:text-cream-50'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-sage-400'}`} />
                      <span className="font-medium text-sm">
                        {item.label[locale as 'en' | 'ar']}
                      </span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Logout Button */}
              <div className="p-3 border-t border-cream-200/10">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-cream-200 hover:bg-red-600/20 hover:text-red-400 transition-all"
                >
                  <LogOut className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium text-sm">
                    {locale === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );

  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  );
}
