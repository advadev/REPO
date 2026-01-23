'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Leaf, Wheat, Check, Star, Sparkles, ImageIcon } from 'lucide-react';
import { MenuItem } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { getImageUrl } from '@/lib/cloudinary';

interface MenuItemCardProps {
  item: MenuItem;
  locale: string;
}

export function MenuItemCard({ item, locale }: MenuItemCardProps) {
  const [imageError, setImageError] = useState(false);
  const showPlaceholder = imageError || !item.image;
  const getDietaryIcon = (type: string) => {
    switch (type) {
      case 'vegetarian':
        return <Leaf className="w-3.5 h-3.5" />;
      case 'vegan':
        return <Leaf className="w-3.5 h-3.5" />;
      case 'gluten-free':
        return <Wheat className="w-3.5 h-3.5" />;
      case 'halal':
        return <Check className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const getDietaryColor = (type: string) => {
    switch (type) {
      case 'vegetarian':
        return 'bg-emerald-500/90 text-white';
      case 'vegan':
        return 'bg-green-600/90 text-white';
      case 'gluten-free':
        return 'bg-amber-500/90 text-white';
      case 'halal':
        return 'bg-sage-600/90 text-white';
      default:
        return 'bg-forest-500/90 text-white';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3 }}
      className="group relative h-full"
    >
      {/* Glow Effect on Hover - Desktop only */}
      <div className="hidden md:block absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />

      {/* Card Container */}
      <div className="relative bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-lg md:shadow-xl hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        {/* Image Section */}
        <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden bg-forest-100">
          {showPlaceholder ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageIcon className="w-16 h-16 text-forest-300" />
            </div>
          ) : (
            <Image
              src={getImageUrl(item.image, { width: 600, height: 400, crop: 'fill' })}
              alt={item.name[locale as 'en' | 'ar']}
              fill
              className="object-cover transition-transform duration-500 md:group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/30 to-transparent" />

            {/* Featured Badge */}
            {item.isFeatured && (
              <div className="absolute top-3 left-3 md:top-4 md:left-4">
                <span className="inline-flex items-center px-2.5 py-1 md:px-3 md:py-1.5 bg-gradient-to-r from-sage-500 to-sage-600 backdrop-blur-sm rounded-full text-xs font-bold text-white shadow-lg">
                  <Star className="w-3 h-3 md:w-3.5 md:h-3.5 mr-1 fill-white" />
                  <span className="hidden sm:inline">{locale === 'ar' ? 'مميز' : 'Featured'}</span>
                </span>
              </div>
            )}

            {/* Price Badge - Dual pricing on mobile & desktop */}
            <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col gap-1">
              {item.price && typeof item.price === 'object' && item.price.usd !== undefined ? (
                <>
                  <span className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-forest-800/95 backdrop-blur-sm rounded-full text-xs md:text-sm font-bold text-sage-300 shadow-lg border border-sage-400/30">
                    ${item.price.usd.toFixed(2)}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-forest-800/95 backdrop-blur-sm rounded-full text-xs md:text-sm font-bold text-sage-300 shadow-lg border border-sage-400/30">
                    {item.price.syp.toLocaleString()} ل.س
                  </span>
                </>
              ) : (
                <span className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-forest-800/95 backdrop-blur-sm rounded-full text-xs md:text-sm font-bold text-sage-300 shadow-lg border border-sage-400/30">
                  {typeof item.price === 'object' && item.price !== null ? `$${item.price.usd.toFixed(2)}` : 'N/A'}
                </span>
              )}
            </div>

            {/* Unavailable Overlay */}
            {!item.isAvailable && (
              <div className="absolute inset-0 bg-forest-900/90 backdrop-blur-sm flex items-center justify-center">
                <span className="inline-flex items-center px-6 py-3 bg-red-600 rounded-full text-sm font-bold text-white shadow-xl">
                  {locale === 'ar' ? 'غير متوفر' : 'Unavailable'}
                </span>
              </div>
            )}

            {/* Dietary Badges - Bottom Left (show max 2 on mobile) */}
            {item.dietaryInfo && item.dietaryInfo.length > 0 && (
              <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 flex flex-wrap gap-1.5 md:gap-2 max-w-[60%]">
                {item.dietaryInfo.slice(0, 2).map((dietary) => (
                  <span
                    key={dietary}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 md:px-2.5 md:py-1 backdrop-blur-sm rounded-full text-xs font-semibold shadow-lg ${getDietaryColor(dietary)}`}
                  >
                    {getDietaryIcon(dietary)}
                    <span className="capitalize text-xs md:text-sm">{dietary}</span>
                  </span>
                ))}
              </div>
            )}

          {/* Title Overlay at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-forest-900/95 to-transparent">
            <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-cream-50 md:group-hover:text-sage-200 transition-colors leading-tight">
              {item.name[locale as 'en' | 'ar']}
            </h3>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 md:p-6 flex-grow flex flex-col">
          {/* Description */}
          {item.description && (
            <p className="text-forest-700 leading-relaxed mb-3 md:mb-4 line-clamp-2 flex-grow text-sm md:text-base">
              {item.description[locale as 'en' | 'ar']}
            </p>
          )}

          {/* Allergens Info */}
          {item.allergens && item.allergens[locale as 'en' | 'ar'] && (
            <div className="pt-3 md:pt-4 border-t border-forest-100">
              <p className="text-xs text-forest-600 flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-sage-500 flex-shrink-0 mt-0.5" />
                <span>
                  <span className="font-semibold">
                    {locale === 'ar' ? 'مسببات الحساسية: ' : 'Allergens: '}
                  </span>
                  {item.allergens[locale as 'en' | 'ar']}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
