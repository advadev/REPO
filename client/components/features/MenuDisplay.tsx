'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { Grid3x3, Coffee, UtensilsCrossed, Sparkles, ArrowRight, Clock, ImageIcon } from 'lucide-react';
import { Facility } from '@/types';
import { motion } from 'framer-motion';
import { useFacilities } from '@/hooks/useFacilities';
import { getImageUrl } from '@/lib/cloudinary';

// Menu Facility Card - Links to /menu/[slug]
function MenuFacilityCard({ facility, locale }: { facility: Facility; locale: string }) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = facility.thumbnail || facility.images?.[0];
  const showPlaceholder = imageError || !imageUrl;

  return (
    <Link href={`/${locale}/menu/${facility.slug}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group cursor-pointer relative h-full"
      >
        {/* Glow Effect on Hover */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />

        {/* Card Container */}
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col">
          {/* Image Section */}
          <div className="relative h-64 overflow-hidden bg-forest-100">
            {showPlaceholder ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-16 h-16 text-forest-300" />
              </div>
            ) : (
              <Image
                src={getImageUrl(imageUrl, { width: 600, height: 400, crop: 'fill' })}
                alt={facility.name[locale as 'en' | 'ar']}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                onError={() => setImageError(true)}
              />
            )}

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-transparent" />

            {/* Type Badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-semibold text-forest-800 shadow-lg capitalize">
                {facility.type === 'restaurant' ? (
                  <UtensilsCrossed className="w-4 h-4 mr-1.5 text-sage-600" />
                ) : (
                  <Coffee className="w-4 h-4 mr-1.5 text-sage-600" />
                )}
                {locale === 'ar'
                  ? facility.type === 'restaurant'
                    ? 'مطعم'
                    : 'مقهى'
                  : facility.type === 'restaurant'
                  ? 'Restaurant'
                  : 'Café'}
              </span>
            </div>

            {/* Bottom Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-cream-50 mb-2 group-hover:text-sage-200 transition-colors">
                {facility.name[locale as 'en' | 'ar']}
              </h3>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 flex-grow flex flex-col">
            {/* Description */}
            <p className="text-forest-700 leading-relaxed mb-6 line-clamp-2 flex-grow">
              {facility.description[locale as 'en' | 'ar']}
            </p>

            {/* Meta Info */}
            <div className="flex items-center justify-between pt-4 border-t border-forest-100">
              <div className="flex items-center gap-4 text-sm text-forest-600">
                {facility.operatingHours && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-sage-500" />
                    <span className="font-medium">{locale === 'ar' ? 'مفتوح' : 'Open'}</span>
                  </div>
                )}
              </div>

              {/* View Menu Arrow */}
              <div className="flex items-center gap-2 text-sage-600 font-semibold group-hover:text-sage-500 transition-colors">
                <span className="text-sm">{locale === 'ar' ? 'القائمة' : 'View Menu'}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function MenuDisplay() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const locale = useLocale();

  // Fetch facilities from backend API
  const { data: allFacilities = [], isLoading, error } = useFacilities();

  // Filter to only restaurant and cafe facilities
  const menuFacilities = allFacilities.filter((f) =>
    ['restaurant', 'cafe'].includes(f.type)
  );

  // Filter by selected type
  const filteredFacilities =
    selectedType === 'all'
      ? menuFacilities
      : menuFacilities.filter((f) => f.type === selectedType);

  const facilityTypes = [
    { key: 'all', icon: Grid3x3 },
    { key: 'restaurant', icon: UtensilsCrossed },
    { key: 'cafe', icon: Coffee },
  ];

  const getTypeLabel = (key: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      all: { en: 'All', ar: 'الكل' },
      restaurant: { en: 'Restaurants', ar: 'مطاعم' },
      cafe: { en: 'Cafés', ar: 'مقاهي' },
    };
    return labels[key]?.[locale as 'en' | 'ar'] || key;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl overflow-hidden shadow-xl animate-pulse"
          >
            <div className="h-64 bg-forest-100" />
            <div className="p-6 space-y-4">
              <div className="h-6 bg-forest-100 rounded-xl w-3/4" />
              <div className="h-4 bg-forest-100 rounded-xl w-full" />
              <div className="h-4 bg-forest-100 rounded-xl w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-red-700 font-medium">
          {locale === 'ar'
            ? 'فشل تحميل المطاعم. يرجى المحاولة مرة أخرى.'
            : 'Failed to load dining venues. Please try again.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Header with Badge */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-100 border border-sage-300 rounded-full mb-4"
        >
          <Sparkles className="w-4 h-4 text-sage-600" />
          <span className="text-sm font-semibold text-forest-800 uppercase tracking-widest">
            {locale === 'ar' ? 'مطاعمنا ومقاهينا' : 'Our Dining Venues'}
          </span>
        </motion.div>
      </div>

      {/* Facility Type Filters */}
      <div className="flex flex-wrap gap-3 justify-center mb-16">
        {facilityTypes.map((type) => {
          const isActive = selectedType === type.key;
          const Icon = type.icon;

          return (
            <motion.button
              key={type.key}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedType(type.key)}
              className={`group relative px-6 py-3.5 rounded-2xl font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-forest-700 to-forest-600 text-cream-50 shadow-xl shadow-forest-500/30'
                  : 'bg-white text-forest-700 hover:bg-forest-50 shadow-md hover:shadow-lg border border-forest-100'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl opacity-20 blur-xl" />
              )}
              <span className="relative flex items-center gap-2">
                <Icon
                  className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-sage-300' : 'text-forest-600'
                  }`}
                />
                {getTypeLabel(type.key)}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Facilities Grid */}
      {filteredFacilities && filteredFacilities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFacilities.map((facility) => (
            <MenuFacilityCard
              key={facility._id}
              facility={facility}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
            <UtensilsCrossed className="w-10 h-10 text-forest-400" />
          </div>
          <h3 className="text-2xl font-bold text-forest-900 mb-2">
            {locale === 'ar' ? 'لا توجد مطاعم متاحة' : 'No Dining Venues Found'}
          </h3>
          <p className="text-forest-600">
            {locale === 'ar'
              ? 'لم يتم إضافة مطاعم أو مقاهي بعد'
              : 'No restaurants or cafes have been added yet'}
          </p>
        </div>
      )}
    </>
  );
}
