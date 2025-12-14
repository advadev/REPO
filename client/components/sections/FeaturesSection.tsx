'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Trophy, Coffee, Calendar, Users } from 'lucide-react';

const features = [
  { key: 'padel', icon: Trophy },
  { key: 'dining', icon: Coffee },
  { key: 'events', icon: Calendar },
  { key: 'family', icon: Users },
];

export function FeaturesSection() {
  const t = useTranslations('home.features');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-800 mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.key}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-700 rounded-full mb-4 shadow-lg">
                  <Icon className="w-8 h-8 text-cream-50" />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-bold text-forest-800 mb-2">
                  {t(`${feature.key}.title`)}
                </h3>

                {/* Description */}
                <p className="text-gray-600">{t(`${feature.key}.description`)}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
