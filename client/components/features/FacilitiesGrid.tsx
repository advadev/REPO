'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FacilityCard } from './FacilityCard';
import { FacilityModal } from './FacilityModal';
import { useFacilities } from '@/hooks/useFacilities';
import { Facility } from '@/types';
import { motion } from 'framer-motion';
import { Grid3x3, DollarSign, Coffee, Utensils, Dumbbell, Waves, MoreHorizontal } from 'lucide-react';
import { FacilitiesGridSkeleton } from '@/components/ui/skeletons';

// Mock data for development
const mockFacilities: Facility[] = [
  {
    _id: '1',
    type: 'padel',
    name: { en: 'Professional Padel Courts', ar: 'ملاعب بادل احترافية' },
    description: {
      en: 'Two professional-grade padel courts with premium surfaces and lighting. Perfect for tournaments and practice sessions.',
      ar: 'ملعبان احترافيان للبادل مع أسطح إضاءة متميزة. مثالي للبطولات وجلسات التدريب.'
    },
    images: ['/images/image-3.webp'],
    thumbnail: '/images/image-3.webp',
    isActive: true,
    pricing: { type: 'hourly', amount: 50, currency: 'USD' },
    capacity: 4,
    operatingHours: {},
    amenities: { en: 'Premium surfaces, Professional lighting, Equipment rental', ar: 'أسطح متميزة، إضاءة احترافية، تأجير معدات' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    type: 'restaurant',
    name: { en: 'Heritage Restaurant', ar: 'مطعم التراث' },
    description: {
      en: 'Fine dining experience with international and local cuisine. Elegant atmosphere perfect for family gatherings.',
      ar: 'تجربة طعام فاخرة مع مأكولات عالمية ومحلية. أجواء أنيقة مثالية للتجمعات العائلية.'
    },
    images: ['/images/image-2.webp'],
    thumbnail: '/images/image-2.webp',
    isActive: true,
    capacity: 100,
    operatingHours: {},
    amenities: { en: 'Air conditioning, Outdoor seating, Private dining rooms', ar: 'تكييف هواء، جلوس خارجي، غرف طعام خاصة' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '3',
    type: 'pool',
    name: { en: 'Olympic Swimming Pool', ar: 'حمام سباحة أولمبي' },
    description: {
      en: 'Olympic-size swimming pool with stunning views and modern facilities. Open for members year-round.',
      ar: 'حمام سباحة بالحجم الأولمبي مع إطلالات خلابة ومرافق حديثة. مفتوح للأعضاء على مدار العام.'
    },
    images: ['/images/image-1.webp'],
    thumbnail: '/images/image-1.webp',
    isActive: true,
    capacity: 50,
    operatingHours: {},
    amenities: { en: 'Changing rooms, Showers, Lifeguard on duty, Pool equipment', ar: 'غرف تغيير ملابس، دش، منقذ، معدات حمام السباحة' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '4',
    type: 'cafe',
    name: { en: 'Members Lounge & Café', ar: 'صالة الأعضاء والمقهى' },
    description: {
      en: 'Relaxing café space with premium coffee and light refreshments. Perfect for casual meetings and socializing.',
      ar: 'مساحة مقهى مريحة مع قهوة متميزة ومرطبات خفيفة. مثالي للقاءات غير الرسمية والتواصل الاجتماعي.'
    },
    images: ['/images/image-4.webp'],
    thumbnail: '/images/image-4.webp',
    isActive: true,
    capacity: 40,
    operatingHours: {},
    amenities: { en: 'Free WiFi, Comfortable seating, Outdoor terrace', ar: 'واي فاي مجاني، مقاعد مريحة، تراس خارجي' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '5',
    type: 'gym',
    name: { en: 'Fitness Center', ar: 'مركز اللياقة البدنية' },
    description: {
      en: 'State-of-the-art fitness center with modern equipment and personal training services available.',
      ar: 'مركز لياقة بدنية حديث مع معدات متطورة وخدمات تدريب شخصية متاحة.'
    },
    images: ['/images/image-1.webp'],
    thumbnail: '/images/image-1.webp',
    isActive: true,
    pricing: { type: 'membership', amount: 100, currency: 'USD' },
    capacity: 30,
    operatingHours: {},
    amenities: { en: 'Modern equipment, Personal trainers, Locker rooms, Showers', ar: 'معدات حديثة، مدربون شخصيون، خزائن، دش' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
];

export function FacilitiesGrid() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const locale = useLocale();
  const t = useTranslations('facilities');

  const { data: facilities, isLoading, error } = useFacilities(
    selectedType === 'all' ? undefined : selectedType
  );

  // Use mock data if API fails (for development)
  const displayFacilities = error ? mockFacilities : (facilities || []);
  const filteredFacilities = selectedType === 'all'
    ? displayFacilities
    : displayFacilities.filter((f: Facility) => f.type === selectedType);

  const types = [
    { key: 'all', icon: Grid3x3 },
    { key: 'padel', icon: DollarSign },
    { key: 'cafe', icon: Coffee },
    { key: 'restaurant', icon: Utensils },
    { key: 'gym', icon: Dumbbell },
    { key: 'pool', icon: Waves },
    { key: 'other', icon: MoreHorizontal },
  ];

  if (isLoading) {
    return <FacilitiesGridSkeleton count={6} />;
  }

  return (
    <>
      {/* Development Notice (only shown when using mock data) */}
      {error && (
        <div className="mb-8 p-4 bg-sage-100 border border-sage-300 rounded-2xl text-center">
          <p className="text-forest-700 font-medium">
            {locale === 'ar'
              ? '📝 وضع التطوير: يتم عرض بيانات تجريبية (لا يوجد اتصال بالخادم)'
              : '📝 Development Mode: Showing demo data (No server connection)'}
          </p>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-16">
        {types.map((type) => {
          const Icon = type.icon;
          const isActive = selectedType === type.key;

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
              {/* Glow effect on active */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-sage-400 to-forest-400 rounded-2xl opacity-20 blur-xl" />
              )}

              <span className="relative flex items-center gap-2">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-sage-300' : 'text-forest-600'
                }`} />
                {type.key === 'all' ? t('filterAll') : t(`types.${type.key}`)}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredFacilities && filteredFacilities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFacilities.map((facility: Facility) => (
            <FacilityCard
              key={facility._id}
              facility={facility}
              locale={locale}
              onClick={() => setSelectedFacility(facility)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-forest-100 rounded-full mb-6">
            <span className="text-4xl">🏛️</span>
          </div>
          <h3 className="text-2xl font-bold text-forest-900 mb-2">
            {locale === 'ar' ? 'لا توجد مرافق متاحة' : 'No Facilities Found'}
          </h3>
          <p className="text-forest-600">
            {locale === 'ar' ? 'حاول تحديد فئة أخرى' : 'Try selecting a different category'}
          </p>
        </div>
      )}

      {/* Modal */}
      <FacilityModal
        facility={selectedFacility}
        locale={locale}
        isOpen={!!selectedFacility}
        onClose={() => setSelectedFacility(null)}
      />
    </>
  );
}
