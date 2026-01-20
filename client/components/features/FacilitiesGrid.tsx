'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FacilityCard } from './FacilityCard';
import { FacilityModal } from './FacilityModal';
import { useFacilities } from '@/hooks/useFacilities';
import type { Facility, FacilityType } from '@/types';
import { motion } from 'framer-motion';
import { Grid3x3, DollarSign, Coffee, Utensils, Dumbbell, Waves, MoreHorizontal } from 'lucide-react';
import { FacilitiesGridSkeleton } from '@/components/ui/skeletons';

export function FacilitiesGrid() {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const locale = useLocale();
  const t = useTranslations('facilities');

  // Fetch facilities from backend API
  const { data: facilities = [], isLoading, error } = useFacilities(
    selectedType === 'all' ? undefined : (selectedType as FacilityType | undefined)
  );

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

  if (error) {
    return (
      <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
        <p className="text-red-700 font-medium">
          {locale === 'ar'
            ? '❌ فشل تحميل المرافق. يرجى المحاولة مرة أخرى.'
            : '❌ Failed to load facilities. Please try again.'}
        </p>
      </div>
    );
  }

  return (
    <>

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
      {facilities && facilities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility: Facility) => (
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
