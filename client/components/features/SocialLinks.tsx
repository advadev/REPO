'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

export function SocialLinks() {
  const t = useTranslations('contact.social');

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/americanfamilyclub',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:bg-blue-500',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/americanfamilyclub',
      color: 'from-pink-500 to-purple-600',
      hoverColor: 'hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/afc_aleppo',
      color: 'from-sky-500 to-sky-600',
      hoverColor: 'hover:bg-sky-500',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/company/american-family-club',
      color: 'from-blue-600 to-blue-700',
      hoverColor: 'hover:bg-blue-600',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@americanfamilyclub',
      color: 'from-red-500 to-red-600',
      hoverColor: 'hover:bg-red-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="relative"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 hover:opacity-20 blur-lg transition duration-500" />

      {/* Card */}
      <div className="relative bg-white rounded-3xl shadow-xl p-8">
        <h3 className="font-display text-2xl font-bold text-forest-900 mb-2">
          {t('title')}
        </h3>
        <p className="text-forest-700 mb-6">
          {t('subtitle')}
        </p>

        {/* Social Icons Grid */}
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
                aria-label={social.name}
              >
                {/* Glow on hover */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${social.color} rounded-xl opacity-0 group-hover:opacity-50 blur transition duration-300`} />

                {/* Icon Container */}
                <div className={`relative w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center transition-all duration-300 ${social.hoverColor} group-hover:text-white`}>
                  <Icon className="w-6 h-6 text-forest-600 group-hover:text-white transition-colors" />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Follow Us Badge */}
        <div className="mt-6 pt-6 border-t border-forest-100">
          <div className="flex items-center justify-center gap-2 text-sm text-forest-600">
            <span className="font-semibold">{t('followUs')}</span>
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-sage-400 to-forest-400 border-2 border-white"
                />
              ))}
            </div>
            <span className="text-sage-600 font-bold">5,000+</span>
            <span>{t('followers')}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
