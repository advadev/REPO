'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { EventCard } from './EventCard';
import { Grid3x3, Calendar, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { Event } from '@/types';
import { motion } from 'framer-motion';
import { EventsGridSkeleton } from '@/components/ui/skeletons';

// Mock events data for development
const mockEvents: Event[] = [
  {
    _id: '1',
    title: {
      en: 'Summer Family Festival',
      ar: 'مهرجان العائلة الصيفي'
    },
    description: {
      en: 'Join us for a day of family fun with activities, games, food, and entertainment for all ages.',
      ar: 'انضم إلينا ليوم من المرح العائلي مع الأنشطة والألعاب والطعام والترفيه لجميع الأعمار.'
    },
    image: '/images/image-1.webp',
    startDate: '2025-07-15T10:00:00',
    endDate: '2025-07-15T18:00:00',
    location: {
      en: 'Main Club Grounds',
      ar: 'أرض النادي الرئيسية'
    },
    capacity: 200,
    registeredCount: 85,
    status: 'upcoming',
    price: 10,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '2',
    title: {
      en: 'Padel Tournament Championship',
      ar: 'بطولة البادل'
    },
    description: {
      en: 'Annual padel tournament for club members. Register your team and compete for the championship trophy.',
      ar: 'بطولة البادل السنوية لأعضاء النادي. سجل فريقك وتنافس على كأس البطولة.'
    },
    image: '/images/image-3.webp',
    startDate: '2025-08-05T09:00:00',
    endDate: '2025-08-05T17:00:00',
    location: {
      en: 'Padel Courts',
      ar: 'ملاعب البادل'
    },
    capacity: 32,
    registeredCount: 28,
    status: 'upcoming',
    price: 20,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '3',
    title: {
      en: 'Culinary Workshop: Syrian Cuisine',
      ar: 'ورشة طهي: المطبخ السوري'
    },
    description: {
      en: 'Learn to prepare authentic Syrian dishes with our master chef. Limited spots available.',
      ar: 'تعلم تحضير الأطباق السورية الأصيلة مع الشيف المتخصص. أماكن محدودة.'
    },
    image: '/images/image-2.webp',
    startDate: '2025-07-22T14:00:00',
    endDate: '2025-07-22T17:00:00',
    location: {
      en: 'Restaurant Kitchen',
      ar: 'مطبخ المطعم'
    },
    capacity: 15,
    registeredCount: 12,
    status: 'upcoming',
    price: 25,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '4',
    title: {
      en: 'Kids Summer Camp Week 1',
      ar: 'المخيم الصيفي للأطفال - الأسبوع الأول'
    },
    description: {
      en: 'Week-long summer camp for children ages 6-12 with sports, arts, crafts, and educational activities.',
      ar: 'مخيم صيفي لمدة أسبوع للأطفال من سن 6-12 سنة مع الرياضة والفنون والحرف والأنشطة التعليمية.'
    },
    image: '/images/image-4.webp',
    startDate: '2025-07-08T08:00:00',
    endDate: '2025-07-12T16:00:00',
    location: {
      en: 'Youth Center',
      ar: 'مركز الشباب'
    },
    capacity: 40,
    registeredCount: 35,
    status: 'upcoming',
    price: 100,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '5',
    title: {
      en: 'Live Music Night',
      ar: 'ليلة الموسيقى الحية'
    },
    description: {
      en: 'Enjoy an evening of live music performances by local and international artists.',
      ar: 'استمتع بأمسية من العروض الموسيقية الحية من قبل فنانين محليين ودوليين.'
    },
    image: '/images/image-1.webp',
    startDate: '2025-07-30T19:00:00',
    endDate: '2025-07-30T23:00:00',
    location: {
      en: 'Outdoor Terrace',
      ar: 'التراس الخارجي'
    },
    capacity: 150,
    registeredCount: 92,
    status: 'upcoming',
    price: 15,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
  {
    _id: '6',
    title: {
      en: 'Annual Gala Dinner',
      ar: 'حفل العشاء السنوي'
    },
    description: {
      en: 'Join us for our prestigious annual gala dinner celebrating our heritage and community.',
      ar: 'انضم إلينا في حفل العشاء السنوي المرموق احتفالاً بتراثنا ومجتمعنا.'
    },
    image: '/images/image-2.webp',
    startDate: '2025-06-15T19:00:00',
    endDate: '2025-06-15T23:30:00',
    location: {
      en: 'Grand Ballroom',
      ar: 'القاعة الكبرى'
    },
    capacity: 250,
    registeredCount: 250,
    status: 'past',
    price: 50,
    registrants: [],
    createdAt: '',
    updatedAt: ''
  },
];

export function EventsDisplay() {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const locale = useLocale();

  // In production, fetch from API
  // const { data: events, isLoading, error } = useEvents();

  // For now, use mock data
  const events = mockEvents;
  const isLoading = false;
  const error = null;

  // Filter events by status
  const filteredEvents = selectedStatus === 'all'
    ? events.filter(e => e.status === 'upcoming')
    : selectedStatus === 'past'
    ? events.filter(e => e.status === 'past')
    : selectedStatus === 'featured'
    ? events.filter(e => e.registeredCount >= (e.capacity * 0.8))
    : events.filter(e => e.status === selectedStatus);

  const filters = [
    { key: 'all', icon: Grid3x3, label: { en: 'Upcoming', ar: 'القادمة' } },
    { key: 'featured', icon: Sparkles, label: { en: 'Featured', ar: 'مميزة' } },
    { key: 'past', icon: Clock, label: { en: 'Past Events', ar: 'الفعاليات السابقة' } },
  ];

  if (isLoading) {
    return <EventsGridSkeleton count={6} />;
  }

  return (
    <>
      {/* Development Notice */}
      {error && (
        <div className="mb-8 p-4 bg-sage-100 border border-sage-300 rounded-2xl text-center">
          <p className="text-forest-700 font-medium">
            {locale === 'ar'
              ? '📝 وضع التطوير: يتم عرض بيانات تجريبية'
              : '📝 Development Mode: Showing demo data'}
          </p>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-16">
        {filters.map((filter) => {
          const isActive = selectedStatus === filter.key;
          const Icon = filter.icon;

          return (
            <motion.button
              key={filter.key}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedStatus(filter.key)}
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
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-sage-300' : 'text-forest-600'
                }`} />
                {filter.label[locale as 'en' | 'ar']}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Events Grid */}
      {filteredEvents && filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event: Event) => (
            <EventCard
              key={event._id}
              event={event}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
            <span className="text-4xl">📅</span>
          </div>
          <h3 className="text-2xl font-bold text-forest-900 mb-2">
            {locale === 'ar' ? 'لا توجد فعاليات' : 'No Events Found'}
          </h3>
          <p className="text-forest-600">
            {locale === 'ar' ? 'حاول تحديد فئة أخرى' : 'Try selecting a different filter'}
          </p>
        </div>
      )}
    </>
  );
}
