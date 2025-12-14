'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Sparkles } from 'lucide-react';

export function LocationMap() {
  const t = useTranslations('contact');

  // Aleppo coordinates (approximate - adjust as needed)
  const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51779.39024807435!2d37.13195!3d36.20151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152ff813b98e0a71%3A0x5b7a8c8a0c8a0c8a!2sAleppo%2C%20Syria!5e0!3m2!1sen!2s!4v1234567890';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="relative"
    >
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-100 border border-sage-300 rounded-full mb-4">
          <MapPin className="w-4 h-4 text-sage-600" />
          <span className="text-sm font-semibold text-forest-800 uppercase tracking-wider">
            {t('map.badge')}
          </span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-forest-900 mb-3">
          {t('map.title')}
        </h2>
        <p className="text-forest-700 text-lg max-w-2xl mx-auto">
          {t('map.subtitle')}
        </p>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 hover:opacity-20 blur-lg transition duration-500" />

      {/* Map Container */}
      <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="relative h-[500px]">
          {/* Map Placeholder with Premium Styling */}
          <div className="absolute inset-0 bg-gradient-to-br from-forest-100 via-sage-50 to-cream-100 flex items-center justify-center">
            <div className="text-center p-12 max-w-2xl">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-sage-500 to-forest-500 rounded-full mb-6 shadow-xl">
                <MapPin className="w-10 h-10 text-white" />
              </div>

              <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">
                {t('info.addressValue')}
              </h3>

              <p className="text-forest-700 mb-6 leading-relaxed">
                {t('map.description')}
              </p>

              {/* Get Directions Button */}
              <motion.a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t('info.addressValue'))}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-forest-700 to-forest-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Navigation className="w-5 h-5" />
                {t('map.getDirections')}
              </motion.a>

              <div className="mt-8 pt-8 border-t border-forest-200">
                <p className="text-sm text-forest-600 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-sage-500" />
                  {t('map.note')}
                </p>
              </div>
            </div>
          </div>

          {/*
          To add Google Maps, uncomment and configure:
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="American Family Club Location"
          />
          */}
        </div>
      </div>
    </motion.div>
  );
}

