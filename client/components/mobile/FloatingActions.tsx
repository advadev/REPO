'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const locale = useLocale();
  const pathname = usePathname();

  // Hide on admin pages
  const isAdminPage = pathname?.includes('/admin');

  // Hide on scroll down, show on scroll up (optional)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only hide if scrolling down and past 100px
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Don't render on admin pages
  if (isAdminPage) {
    return null;
  }

  return (
    <>
      {/* Only show on mobile/tablet */}
      <div className="lg:hidden fixed bottom-0 right-0 z-50 pointer-events-none">
        <div className="px-4 pb-6">
          <AnimatePresence>
            {isVisible && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ duration: 0.3, type: 'spring' }}
                className="pointer-events-auto"
              >
                {/* Instagram Book Button - Bottom Right */}
                <motion.a
                  href="https://www.instagram.com/american.family.clubbbb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                  aria-label="Book via Instagram"
                >
                  {/* Glow effect */}
                  <div className="absolute -inset-3 bg-gradient-to-r from-forest-400 via-sage-400 to-forest-400 rounded-full opacity-40 group-hover:opacity-60 blur-xl transition-opacity duration-300 animate-pulse" />

                  {/* Button */}
                  <div className="relative bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 rounded-full shadow-2xl px-6 py-4 flex items-center gap-3 transition-all duration-300 group-hover:shadow-forest-500/50 group-hover:scale-105">
                    {/* Shine effect */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

                    <Instagram className="w-6 h-6 text-white relative z-10 animate-pulse" />
                    <div className="relative z-10">
                      <div className="text-white font-bold text-sm leading-tight">
                        {locale === 'ar' ? 'احجز الآن' : 'Book Now'}
                      </div>
                    </div>
                  </div>

                  {/* Notification dot */}
                  <div className="absolute -top-1 -right-1">
                    <div className="relative">
                      <div className="w-3 h-3 bg-sage-400 rounded-full animate-ping absolute" />
                      <div className="w-3 h-3 bg-sage-400 rounded-full relative" />
                    </div>
                  </div>
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
