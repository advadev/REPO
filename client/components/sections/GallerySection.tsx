'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';

export function GallerySection() {
  const t = useTranslations('home.gallery');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images = [
    { src: '/images/image-1.webp', title: 'pool', span: 'col-span-2 row-span-2' },
    { src: '/images/image-2.webp', title: 'restaurant', span: 'col-span-1 row-span-1' },
    { src: '/images/image-3.webp', title: 'padel', span: 'col-span-1 row-span-1' },
    { src: '/images/image-4.webp', title: 'lounge', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-forest-600 font-semibold text-sm uppercase tracking-wider">
            {t('label')}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-forest-800 mt-3 mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className={`${image.span} relative group cursor-pointer overflow-hidden rounded-2xl min-h-[180px] sm:min-h-[200px] md:min-h-[250px]`}
            >
              <Image
                src={image.src}
                alt={t(`${image.title}.title`)}
                fill
                className={`object-cover transition-transform duration-500 ${
                  hoveredIndex === index ? 'scale-110' : 'scale-100'
                }`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {t(`${image.title}.title`)}
                  </h3>
                  <p className="text-cream-200 text-sm">
                    {t(`${image.title}.description`)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
