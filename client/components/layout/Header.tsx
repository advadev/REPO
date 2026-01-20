'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Phone, Home, MapPin, Menu as MenuIcon, MessageSquare, Facebook, Instagram, Twitter, User, LogOut, LayoutDashboard, ShieldCheck, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/contexts/AuthContext';
import { toast } from 'sonner';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success(locale === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
      router.push(`/${locale}`);
      setShowUserMenu(false);
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشل تسجيل الخروج' : 'Logout failed');
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    checkMobile();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { key: 'home', href: '/', icon: Home },
    { key: 'facilities', href: '/facilities', icon: MapPin },
    { key: 'menu', href: '/menu', icon: MenuIcon },
    { key: 'blog', href: '/blog', icon: BookOpen },
    { key: 'contact', href: '/contact', icon: MessageSquare },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        isScrolled ? 'glass-dark shadow-lg py-4 border-b-2 border-sage-400/30' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo - Left */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-4 group relative flex-shrink-0"
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-sage-400/30 group-hover:ring-sage-400/60 transition-all duration-300 group-hover:scale-105">
              <Image
                src="/images/logo.jpg"
                alt="American Family Club Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden lg:flex flex-col">
              <span
                className={cn(
                  'font-display text-xl font-bold transition-colors leading-tight',
                  isScrolled ? 'text-cream-50' : 'text-white'
                )}
              >
                American Family Club
              </span>
              <span className="text-xs text-sage-300 tracking-wider font-medium uppercase">
                Aleppo's Premier Family Club
              </span>
            </div>
          </Link>

          {/* Navigation Links - Center */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item) => {
              const isActive = pathname === `/${locale}${item.href}` ||
                               (item.href === '/' && pathname === `/${locale}`);

              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    'font-medium transition-colors relative group',
                    isActive
                      ? 'text-sage-300 font-semibold'
                      : isScrolled
                        ? 'text-cream-50 hover:text-sage-300'
                        : 'text-white hover:text-cream-200'
                  )}
                >
                  {t(item.key)}
                  <span className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-sage-400 transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )} />
                </Link>
              );
            })}
          </nav>

          {/* CTA Button + User Menu + Language - Right */}
          <div className="hidden md:flex items-center gap-4">
            {!user ? (
              <>
                <a
                  href="https://www.instagram.com/americanfamilyclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                >
                  <Button
                    size="sm"
                    variant="primary"
                    className="relative flex items-center gap-2 bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 hover:from-forest-800 hover:via-forest-700 hover:to-forest-800 shadow-lg hover:shadow-2xl hover:shadow-forest-500/50 transition-all hover:scale-105 overflow-hidden"
                  >
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

                    <Instagram className="w-4 h-4 relative z-10" />
                    <span className="relative z-10 font-bold">
                      {locale === 'ar' ? 'احجز عبر Instagram' : 'Book via Instagram'}
                    </span>
                  </Button>
                </a>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                    isScrolled ? "bg-white/10 hover:bg-white/20" : "bg-white/10 hover:bg-white/20"
                  )}
                >
                  <div className="w-8 h-8 rounded-full bg-sage-500 flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {user.firstName?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="text-cream-50 font-medium">
                    {user.firstName}
                  </span>
                  {user.role === 'admin' && (
                    <ShieldCheck className="w-4 h-4 text-sage-300" />
                  )}
                </button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-forest-100 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-forest-100">
                        <p className="font-semibold text-forest-900">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-sm text-forest-600">{user.email}</p>
                        <p className="text-xs text-sage-600 mt-1 capitalize">
                          {user.role}
                        </p>
                      </div>
                      <div className="py-2">
                        <Link
                          href={`/${locale}/dashboard`}
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-forest-50 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-forest-600" />
                          <span className="text-forest-900 font-medium">
                            {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                          </span>
                        </Link>
                        <Link
                          href={`/${locale}/profile`}
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-forest-50 transition-colors"
                        >
                          <User className="w-4 h-4 text-forest-600" />
                          <span className="text-forest-900 font-medium">
                            {locale === 'ar' ? 'الملف الشخصي' : 'Profile'}
                          </span>
                        </Link>
                        {user.role === 'admin' && (
                          <Link
                            href={`/${locale}/admin`}
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-forest-50 transition-colors"
                          >
                            <ShieldCheck className="w-4 h-4 text-forest-600" />
                            <span className="text-forest-900 font-medium">
                              {locale === 'ar' ? 'الإدارة' : 'Admin'}
                            </span>
                          </Link>
                        )}
                      </div>
                      <div className="border-t border-forest-100">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <LogOut className="w-4 h-4 text-red-600" />
                          <span className="text-red-700 font-medium">
                            {locale === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <LanguageSwitcher />
          </div>

          {/* Mobile: Language Toggle + Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {/* One-Tap Language Switcher - Clear Text */}
            <Link
              href={pathname.replace(`/${locale}`, locale === 'en' ? '/ar' : '/en')}
              className={cn(
                'px-5 py-2.5 rounded-xl font-bold text-base transition-all shadow-lg border-2',
                isScrolled
                  ? 'bg-sage-500 hover:bg-sage-600 text-white border-sage-400'
                  : 'bg-sage-500/90 hover:bg-sage-600 text-white border-sage-400/50'
              )}
              aria-label={locale === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {locale === 'en' ? 'عربي' : 'English'}
            </Link>

            {/* Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'p-2.5 rounded-xl transition-colors border-2',
                isScrolled
                  ? 'text-cream-50 hover:bg-white/10 border-white/20'
                  : 'text-white hover:bg-white/10 border-white/20'
              )}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
              style={{ top: isScrolled ? '80px' : '96px' }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.nav
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-20 bottom-0 w-64 bg-forest-800 shadow-2xl md:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-4">
                {navItems.map((item) => {
                  const isActive = pathname === `/${locale}${item.href}` ||
                                   (item.href === '/' && pathname === `/${locale}`);

                  return (
                    <Link
                      key={item.key}
                      href={`/${locale}${item.href}`}
                      className={cn(
                        "flex items-center gap-3 py-3 text-lg font-medium transition-colors border-b border-white/10",
                        isActive
                          ? "text-sage-300 font-semibold"
                          : "text-cream-50 hover:text-sage-300"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon className="w-5 h-5" />
                      {t(item.key)}
                    </Link>
                  );
                })}

                {/* User Section or Login Button */}
                {user ? (
                  <div className="mt-4 p-4 bg-white/10 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-sage-500 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {user.firstName?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div>
                        <p className="text-cream-50 font-semibold">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-xs text-cream-300 capitalize">{user.role}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Link
                        href={`/${locale}/dashboard`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cream-50" />
                        <span className="text-cream-50 text-sm">
                          {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                        </span>
                      </Link>
                      <Link
                        href={`/${locale}/profile`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
                      >
                        <User className="w-4 h-4 text-cream-50" />
                        <span className="text-cream-50 text-sm">
                          {locale === 'ar' ? 'الملف الشخصي' : 'Profile'}
                        </span>
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          href={`/${locale}/admin`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-sage-300" />
                          <span className="text-cream-50 text-sm">
                            {locale === 'ar' ? 'الإدارة' : 'Admin'}
                          </span>
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-colors w-full"
                      >
                        <LogOut className="w-4 h-4 text-red-300" />
                        <span className="text-red-300 text-sm">
                          {locale === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                        </span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <a
                    href="https://www.instagram.com/americanfamilyclub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block mt-4 group"
                  >
                    <Button
                      size="md"
                      variant="primary"
                      className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 hover:from-forest-800 hover:via-forest-700 hover:to-forest-800 shadow-xl hover:shadow-2xl hover:shadow-forest-500/30 relative overflow-hidden"
                    >
                      {/* Animated gradient background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

                      <Instagram className="w-5 h-5 relative z-10 animate-pulse" />
                      <div className="relative z-10">
                        <div className="font-bold">
                          {locale === 'ar' ? 'احجز عبر Instagram' : 'Book via Instagram'}
                        </div>
                        <div className="text-xs opacity-90">
                          {locale === 'ar' ? 'تواصل معنا مباشرة' : 'Direct Message Us'}
                        </div>
                      </div>
                    </Button>
                  </a>
                )}

                {/* Social Media Links */}
                <div className="pt-6">
                  <p className="text-cream-200 text-sm mb-3 font-medium">Follow Us</p>
                  <div className="flex gap-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-50 hover:text-sage-300 transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-50 hover:text-sage-300 transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream-50 hover:text-sage-300 transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
