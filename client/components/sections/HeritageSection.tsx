'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Award, Users, Calendar, Crown } from 'lucide-react';

export function HeritageSection() {
  const t = useTranslations('home.heritage');

  const milestones = [
    { icon: Calendar, key: 'founded' },
    { icon: Users, key: 'members' },
    { icon: Award, key: 'awards' },
    { icon: Crown, key: 'legacy' },
  ];

  return (
    <section className="py-20 bg-cream-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sage-100 rounded-full blur-3xl opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-forest-600 font-semibold text-sm uppercase tracking-wider">
              {t('label')}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-800 mt-3 mb-6">
              {t('title')}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {t('description')}
            </p>

            {/* Milestones Grid */}
            <div className="grid grid-cols-2 gap-6">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                return (
                  <motion.div
                    key={milestone.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-12 h-12 bg-forest-700 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-cream-50" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-forest-800 mb-1">
                        {t(`${milestone.key}.title`)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {t(`${milestone.key}.description`)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/image-2.webp"
                alt="American Family Club Heritage"
                fill
                className="object-cover"
              />
              {/* Overlay Badge */}
              <div className="absolute top-8 left-8 bg-forest-800/90 backdrop-blur-sm text-cream-50 px-6 py-4 rounded-xl border-2 border-cream-200/30">
                <p className="text-sm font-medium mb-1">Premium</p>
                <p className="text-4xl font-display font-bold">AFC</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
