'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Camera, Sparkles } from 'lucide-react';

interface PhotoGalleryProps {
  locale: string;
}

export function PhotoGallery({ locale }: PhotoGalleryProps) {
  // Mock gallery items - replace with real images later
  const galleryItems = [
    {
      title: locale === 'ar' ? 'مرافق من الطراز العالمي' : 'World-Class Facilities',
      image: '/images/image-1.webp',
      span: 'col-span-1 row-span-1',
    },
    {
      title: locale === 'ar' ? 'الضيافة الممتازة' : 'Premium Hospitality',
      image: '/images/image-2.webp',
      span: 'col-span-1 row-span-1',
    },
    {
      title: locale === 'ar' ? 'مساحات للعائلة' : 'Family Spaces',
      image: '/images/image-3.webp',
      span: 'col-span-2 row-span-1',
    },
    {
      title: locale === 'ar' ? 'التميز في كل التفاصيل' : 'Excellence in Every Detail',
      image: '/images/image-4.webp',
      span: 'col-span-1 row-span-1',
    },
    {
      title: locale === 'ar' ? 'الخبرة المميزة' : 'The Premium Experience',
      image: '/images/image-1.webp',
      span: 'col-span-1 row-span-1',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-forest-100 text-forest-700 rounded-full text-sm font-semibold mb-4">
            <Camera className="w-4 h-4" />
            {locale === 'ar' ? 'معرض الصور' : 'Photo Gallery'}
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-forest-900 mb-6">
            {locale === 'ar'
              ? 'تصور المستقبل'
              : 'Visualizing the Future'}
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            {locale === 'ar'
              ? 'لمحة عن الجودة والتميز الذي نجلبه إلى سوريا'
              : 'A glimpse of the quality and excellence we\'re bringing to Syria'}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-2xl ${item.span}`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />

              <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="font-display text-lg md:text-xl font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href={`/${locale}/facilities`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-forest-700 to-forest-600 hover:from-forest-600 hover:to-forest-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-5 h-5" />
            {locale === 'ar' ? 'استكشف جميع المرافق' : 'Explore All Facilities'}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
