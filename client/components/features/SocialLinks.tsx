'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Users } from 'lucide-react';

export function SocialLinks() {
  const t = useTranslations('contact.social');

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/americanfamilyclub',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/americanfamilyclub',
      color: 'from-pink-500 to-purple-600',
      bgColor: 'bg-gradient-to-br from-pink-500 to-purple-600',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/afc_aleppo',
      color: 'from-sky-500 to-sky-600',
      bgColor: 'bg-sky-500',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/company/american-family-club',
      color: 'from-blue-600 to-blue-700',
      bgColor: 'bg-blue-600',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@americanfamilyclub',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative"
    >
      {/* Outer Glow */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 hover:opacity-20 blur-xl transition duration-500" />

      {/* Card */}
      <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-forest-100 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-sage-100 to-transparent rounded-full opacity-50 blur-3xl -z-0" />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-6">
            <h3 className="font-display text-2xl font-bold text-forest-900 mb-2">
              {t('title')}
            </h3>
            <p className="text-forest-700 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>

          {/* Social Icons Grid */}
          <div className="grid grid-cols-5 gap-3 mb-8">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.1,
                    type: 'spring',
                    stiffness: 200
                  }}
                  whileHover={{ scale: 1.15, y: -4, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative aspect-square"
                  aria-label={social.name}
                >
                  {/* Glow on hover */}
                  <div className={`absolute -inset-2 bg-gradient-to-r ${social.color} rounded-2xl opacity-0 group-hover:opacity-60 blur-lg transition-all duration-300`} />

                  {/* Icon Container */}
                  <div className={`relative w-full h-full bg-forest-50 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:${social.bgColor} border-2 border-forest-200 group-hover:border-transparent shadow-lg group-hover:shadow-2xl`}>
                    <Icon className="w-6 h-6 text-forest-600 group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Tooltip */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-forest-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                    {social.name}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-forest-900 rotate-45" />
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Community Badge */}
          <div className="pt-6 border-t border-forest-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-400 to-forest-400 border-3 border-white shadow-lg flex items-center justify-center"
                    >
                      <Users className="w-5 h-5 text-white" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-forest-900">5,000+</span>
                    <span className="text-sm text-forest-600">{t('followers')}</span>
                  </div>
                  <p className="text-xs text-forest-500 font-medium uppercase tracking-wider">
                    {t('followUs')}
                  </p>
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
