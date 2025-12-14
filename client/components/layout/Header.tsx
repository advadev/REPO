'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Home, MapPin, Menu as MenuIcon, MessageSquare, Facebook, Instagram, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/Button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('nav');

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
                Heritage Since 1876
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

          {/* CTA Button + Language - Right */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+963XXXXXXXXX" className="group">
              <Button
                size="sm"
                variant="secondary"
                className="flex items-center gap-2 shadow-lg hover:shadow-xl transition-all group-hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                {t('bookNow')}
              </Button>
            </a>

            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors',
              isScrolled
                ? 'text-cream-50 hover:bg-white/10'
                : 'text-white hover:bg-white/10'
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

                {/* Mobile CTA Button */}
                <a
                  href="tel:+963XXXXXXXXX"
                  className="block mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button
                    size="md"
                    variant="secondary"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    {t('bookNow')}
                  </Button>
                </a>

                <div className="pt-4 border-b border-white/10 pb-4">
                  <LanguageSwitcher />
                </div>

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
