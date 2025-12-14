'use client';

import { Modal, ModalContent } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { Calendar, Users, Clock, DollarSign } from 'lucide-react';
import { Facility } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface FacilityModalProps {
  facility: Facility | null;
  locale: string;
  isOpen: boolean;
  onClose: () => void;
}

export function FacilityModal({
  facility,
  locale,
  isOpen,
  onClose,
}: FacilityModalProps) {
  const t = useTranslations('facilities.details');

  if (!facility) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Image Gallery */}
      <div className="relative h-96">
        <Image
          src={facility.images[0] || '/images/placeholder.jpg'}
          alt={facility.name[locale as 'en' | 'ar']}
          fill
          className="object-cover"
        />
      </div>

      <ModalContent>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <Badge className="mb-2 capitalize">{facility.type}</Badge>
            <h2 className="text-4xl font-display font-bold text-navy-900">
              {facility.name[locale as 'en' | 'ar']}
            </h2>
          </div>
          {facility.pricing && (
            <div className="text-right">
              <p className="text-sm text-gray-500">{t('startingFrom')}</p>
              <p className="text-3xl font-bold text-gold-500">
                {formatCurrency(facility.pricing.amount, facility.pricing.currency, locale)}
              </p>
              <p className="text-sm text-gray-500">
                {t(`per${facility.pricing.type.charAt(0).toUpperCase() + facility.pricing.type.slice(1)}`)}
              </p>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          {facility.description[locale as 'en' | 'ar']}
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {facility.capacity && (
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-gold-500" />
              <div>
                <p className="text-sm text-gray-500">{t('capacity')}</p>
                <p className="font-semibold">
                  {facility.capacity} {t('people')}
                </p>
              </div>
            </div>
          )}
          {facility.operatingHours && (
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-gold-500" />
              <div>
                <p className="text-sm text-gray-500">{t('operatingHours')}</p>
                <p className="font-semibold">{t('openDaily')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Amenities */}
        {facility.amenities && facility.amenities[locale as 'en' | 'ar'] && (
          <div className="mb-8">
            <h3 className="font-display text-2xl font-bold mb-4">
              {t('amenities')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {typeof facility.amenities[locale as 'en' | 'ar'] === 'string'
                ? facility.amenities[locale as 'en' | 'ar'].split(',').map((amenity: string, i: number) => (
                    <Badge key={i} variant="outline">
                      {amenity.trim()}
                    </Badge>
                  ))
                : Array.isArray(facility.amenities[locale as 'en' | 'ar']) &&
                  facility.amenities[locale as 'en' | 'ar'].map((amenity: string, i: number) => (
                    <Badge key={i} variant="outline">
                      {amenity}
                    </Badge>
                  ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <Button size="lg" className="w-full" variant="secondary">
          {locale === 'ar' ? 'احجز الآن' : 'Book Now'}
        </Button>
      </ModalContent>
    </Modal>
  );
}
