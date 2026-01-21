'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { Event } from '@/types';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  locale: string;
}

export function EventCard({ event, locale }: EventCardProps) {
  const [imageError, setImageError] = useState(false);
  const startDate = new Date(event.startDate);
  // Fallback to first image in images array or empty
  const imageUrl = event.thumbnail || event.images?.[0];
  const showPlaceholder = imageError || !imageUrl;

  return (
    <Link href={`/${locale}/events/${event._id}`}>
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
              src={imageUrl}
              alt={event.title[locale as 'en' | 'ar']}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/30 to-transparent" />

          {/* Date Badge */}
          <div className="absolute top-4 left-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-lg text-center">
              <p className="text-2xl font-bold text-forest-800">
                {format(startDate, 'd')}
              </p>
              <p className="text-xs font-semibold text-sage-600 uppercase">
                {format(startDate, 'MMM')}
              </p>
            </div>
          </div>

          {/* Status Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {event.status === 'past' && (
              <span className="inline-flex items-center px-3 py-1.5 bg-forest-600 backdrop-blur-sm rounded-full text-xs font-bold text-white shadow-lg">
                {locale === 'ar' ? 'منتهي' : 'Past'}
              </span>
            )}
            {event.status === 'upcoming' && (
              <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-sage-500 to-sage-600 backdrop-blur-sm rounded-full text-xs font-bold text-white shadow-lg">
                {locale === 'ar' ? 'قادم' : 'Upcoming'}
              </span>
            )}
          </div>

          {/* Title Overlay at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-forest-900/95 to-transparent">
            <h3 className="font-display text-2xl font-bold text-cream-50 group-hover:text-sage-200 transition-colors leading-tight">
              {event.title[locale as 'en' | 'ar']}
            </h3>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 flex-grow flex flex-col">
          {/* Description */}
          <p className="text-forest-700 leading-relaxed mb-6 line-clamp-2 flex-grow">
            {event.description[locale as 'en' | 'ar']}
          </p>

          {/* Action */}
          <div className="flex items-center justify-end pt-4 border-t border-forest-100">
            <div className="flex items-center gap-2 text-sage-600 font-semibold group-hover:text-sage-500 transition-colors">
              <span className="text-sm">
                {locale === 'ar' ? 'عرض التفاصيل' : 'View Details'}
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
      </motion.div>
    </Link>
  );
}
