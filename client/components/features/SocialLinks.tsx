'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Instagram, Users } from 'lucide-react';

export function SocialLinks() {
  const t = useTranslations('contact.social');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative"
    >
      {/* Outer Glow */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400 rounded-3xl opacity-0 hover:opacity-20 blur-xl transition duration-500" />

      {/* Card */}
      <div className="relative bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-forest-100 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-100 via-purple-100 to-transparent rounded-full opacity-50 blur-3xl -z-0" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-forest-900 mb-2">
              {t('title')}
            </h3>
            <p className="text-forest-700 text-sm sm:text-base leading-relaxed">
              {t('subtitle')}
            </p>
          </div>

          {/* Instagram Link */}
          <motion.a
            href="https://www.instagram.com/american.family.clubbbb/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 rounded-2xl border border-pink-100 hover:border-pink-200 transition-all mb-6"
          >
            {/* Icon */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity" />
              <div className="relative w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <Instagram className="w-7 h-7 text-white" />
              </div>
            </div>

            {/* Text */}
            <div className="flex-1">
              <p className="font-bold text-forest-900 group-hover:text-pink-600 transition-colors">
                @american.family.clubbbb
              </p>
              <p className="text-sm text-forest-600">
                {t('followUs')}
              </p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center group-hover:bg-pink-50 transition-colors">
              <svg className="w-4 h-4 text-forest-600 group-hover:text-pink-600 group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.a>

          {/* Community Badge */}
          <div className="pt-6 border-t border-forest-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-orange-400 border-2 border-white shadow-md flex items-center justify-center"
                    >
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl sm:text-2xl font-bold text-forest-900">5,000+</span>
                    <span className="text-xs sm:text-sm text-forest-600">{t('followers')}</span>
                  </div>
                </div>
              </div>

              {/* Pulse Animation */}
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
