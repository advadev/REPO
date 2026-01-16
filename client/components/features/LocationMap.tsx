'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Sparkles, Phone, Clock, Mail } from 'lucide-react';

export function LocationMap() {
  const t = useTranslations('contact');

  // American Family Club exact coordinates
  const latitude = 36.19956196011395;
  const longitude = 37.126205260389725;
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3327.5!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzbCsDExJzU4LjQiTiAzN8KwMDcnMzQuMyJF!5e0!3m2!1sen!2s!4v1234567890`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-100 border border-sage-300 rounded-full mb-6">
          <MapPin className="w-5 h-5 text-sage-600" />
          <span className="text-sm font-semibold text-forest-800 uppercase tracking-wider">
            {t('map.badge')}
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-900 mb-4">
          {t('map.title')}
        </h2>
        <p className="text-forest-700 text-xl max-w-3xl mx-auto leading-relaxed">
          {t('map.subtitle')}
        </p>
      </div>

      {/* Map Card with Info */}
      <div className="relative">
        {/* Outer Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-sage-400 via-forest-400 to-sage-400 rounded-3xl opacity-20 blur-2xl" />

        {/* Main Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-forest-100">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Map Section - 2 columns */}
            <div className="lg:col-span-2 relative h-[300px] md:h-[400px] lg:h-[600px] bg-gradient-to-br from-forest-100 via-sage-50 to-cream-100">
              {/* Map Placeholder with Premium Styling */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-12 max-w-lg">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-sage-500 to-forest-500 rounded-3xl mb-8 shadow-2xl"
                  >
                    <MapPin className="w-12 h-12 text-white" />
                  </motion.div>

                  <h3 className="font-display text-3xl font-bold text-forest-900 mb-4">
                    {t('info.addressValue')}
                  </h3>

                  <p className="text-forest-700 mb-8 leading-relaxed text-lg">
                    {t('map.description')}
                  </p>

                  {/* Get Directions Button */}
                  <motion.a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-forest-700 to-forest-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
                  >
                    <Navigation className="w-6 h-6" />
                    {t('map.getDirections')}
                  </motion.a>
                </div>
              </div>

              {/* Decorative Corner Elements */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-sage-400/20 to-transparent rounded-br-full" />
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-forest-400/20 to-transparent rounded-tl-full" />

              {/* Google Maps - Ready to enable */}
              {/*
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="American Family Club Location"
                className="absolute inset-0"
              />
              */}
            </div>

            {/* Info Sidebar - 1 column */}
            <div className="lg:col-span-1 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 p-8 lg:p-10 flex flex-col justify-center relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="h-full w-full" style={{
                  backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                  backgroundSize: '30px 30px'
                }} />
              </div>

              <div className="relative z-10 space-y-8">
                {/* Title */}
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream-50 mb-2">
                    {t('info.title')}
                  </h3>
                  <div className="h-1 w-16 bg-gradient-to-r from-sage-400 to-transparent rounded-full" />
                </div>

                {/* Contact Items */}
                <div className="space-y-6">
                  {/* Address */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-sage-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-sage-500/30 transition-all duration-300">
                      <MapPin className="w-6 h-6 text-sage-300" />
                    </div>
                    <div>
                      <p className="text-xs text-sage-300 uppercase tracking-wider mb-1 font-semibold">
                        {t('info.address')}
                      </p>
                      <p className="text-cream-100 font-medium leading-relaxed">
                        {t('info.addressValue')}
                      </p>
                    </div>
                  </motion.div>

                  {/* Phone */}
                  <motion.a
                    href={`tel:${t('info.phoneValue')}`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-sage-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-sage-500/30 group-hover:scale-110 transition-all duration-300">
                      <Phone className="w-6 h-6 text-sage-300" />
                    </div>
                    <div>
                      <p className="text-xs text-sage-300 uppercase tracking-wider mb-1 font-semibold">
                        {t('info.phone')}
                      </p>
                      <p className="text-cream-100 font-medium group-hover:text-sage-300 transition-colors">
                        {t('info.phoneValue')}
                      </p>
                    </div>
                  </motion.a>

                  {/* Email */}
                  <motion.a
                    href={`mailto:${t('info.emailValue')}`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-sage-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-sage-500/30 group-hover:scale-110 transition-all duration-300">
                      <Mail className="w-6 h-6 text-sage-300" />
                    </div>
                    <div>
                      <p className="text-xs text-sage-300 uppercase tracking-wider mb-1 font-semibold">
                        {t('info.email')}
                      </p>
                      <p className="text-cream-100 font-medium group-hover:text-sage-300 transition-colors break-all">
                        {t('info.emailValue')}
                      </p>
                    </div>
                  </motion.a>

                  {/* Hours */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-sage-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:bg-sage-500/30 transition-all duration-300">
                      <Clock className="w-6 h-6 text-sage-300" />
                    </div>
                    <div>
                      <p className="text-xs text-sage-300 uppercase tracking-wider mb-1 font-semibold">
                        {t('info.hours')}
                      </p>
                      <p className="text-cream-100 font-medium">
                        {t('info.hoursValue')}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom Note */}
                <div className="pt-8 mt-8 border-t border-sage-400/20">
                  <p className="text-sm text-sage-300/80 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {t('map.note')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
