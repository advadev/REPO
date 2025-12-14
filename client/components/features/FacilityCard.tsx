'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, Users, ArrowRight, Star } from 'lucide-react';
import { Facility } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface FacilityCardProps {
  facility: Facility;
  locale: string;
  onClick: () => void;
}

export function FacilityCard({ facility, locale, onClick }: FacilityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="group cursor-pointer relative"
    >
      {/* Glow Effect on Hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />

      {/* Card Container */}
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col">
        {/* Image Section */}
        <div className="relative h-72 overflow-hidden">
          <Image
            src={facility.thumbnail || facility.images[0] || '/images/placeholder.jpg'}
            alt={facility.name[locale as 'en' | 'ar']}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-transparent" />

          {/* Type Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-semibold text-forest-800 shadow-lg capitalize">
              <Star className="w-4 h-4 mr-1.5 text-sage-500 fill-sage-500" />
              {facility.type}
            </span>
          </div>

          {/* Price Badge (if exists) */}
          {facility.pricing && (
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center px-4 py-2 bg-sage-500 backdrop-blur-sm rounded-full text-sm font-bold text-white shadow-lg">
                {formatCurrency(facility.pricing.amount, facility.pricing.currency, locale)}
              </span>
            </div>
          )}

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
              {facility.capacity && (
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-sage-500" />
                  <span className="font-medium">{facility.capacity}</span>
                </div>
              )}
              {facility.operatingHours && (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sage-500" />
                  <span className="font-medium">{locale === 'ar' ? 'مفتوح' : 'Open'}</span>
                </div>
              )}
            </div>

            {/* View Details Arrow */}
            <div className="flex items-center gap-2 text-sage-600 font-semibold group-hover:text-sage-500 transition-colors">
              <span className="text-sm">{locale === 'ar' ? 'المزيد' : 'Details'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
