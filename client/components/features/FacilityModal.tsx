'use client';

import { Modal, ModalContent } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { Clock, Instagram, Send } from 'lucide-react';
import { Facility } from '@/types';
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
      {/* Main Thumbnail Image */}
      <div className="relative h-96">
        <Image
          src={facility.thumbnail || facility.images[0] || '/images/placeholder.jpg'}
          alt={facility.name[locale as 'en' | 'ar']}
          fill
          className="object-cover"
        />
      </div>

      <ModalContent>
        {/* Header */}
        <div className="mb-6">
          <Badge className="mb-2 capitalize">{facility.type}</Badge>
          <h2 className="text-4xl font-display font-bold text-navy-900">
            {facility.name[locale as 'en' | 'ar']}
          </h2>
        </div>

        {/* Description */}
        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          {facility.description[locale as 'en' | 'ar']}
        </p>

        {/* Operating Hours */}
        {facility.operatingHours && Object.keys(facility.operatingHours).length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-forest-600" />
              <h3 className="font-display text-xl font-bold text-forest-900">
                {t('operatingHours')}
              </h3>
            </div>

            {(() => {
              // Convert 24h to 12h format
              const formatTime12h = (time24: string) => {
                if (!time24) return '';
                const [hours, minutes] = time24.split(':').map(Number);
                const period = hours >= 12 ? 'PM' : 'AM';
                const hours12 = hours % 12 || 12;
                return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
              };

              const dayLabels: Record<string, { en: string; ar: string }> = {
                monday: { en: 'Monday', ar: 'الاثنين' },
                tuesday: { en: 'Tuesday', ar: 'الثلاثاء' },
                wednesday: { en: 'Wednesday', ar: 'الأربعاء' },
                thursday: { en: 'Thursday', ar: 'الخميس' },
                friday: { en: 'Friday', ar: 'الجمعة' },
                saturday: { en: 'Saturday', ar: 'السبت' },
                sunday: { en: 'Sunday', ar: 'الأحد' },
              };

              const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
              const allHours = daysOrder.map(day => facility.operatingHours[day]).filter(Boolean);

              // Check if all days have the same hours
              const allSame = allHours.length > 0 && allHours.every(h =>
                h.open === allHours[0].open &&
                h.close === allHours[0].close &&
                h.closed === allHours[0].closed
              );

              if (allSame) {
                const firstDay = allHours[0];
                return (
                  <div className="flex items-center justify-between px-6 py-4 bg-forest-50/50 rounded-xl border border-forest-100">
                    <span className="font-semibold text-forest-800 text-lg">
                      {locale === 'ar' ? 'يومياً' : 'Daily'}
                    </span>
                    {firstDay.closed ? (
                      <span className="text-base font-medium text-red-600">
                        {locale === 'ar' ? 'مغلق' : 'Closed'}
                      </span>
                    ) : (
                      <span className="text-base font-medium text-forest-600">
                        {formatTime12h(firstDay.open)} - {formatTime12h(firstDay.close)}
                      </span>
                    )}
                  </div>
                );
              }

              // Show individual days if different
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {daysOrder.map((day) => {
                    const hours = facility.operatingHours[day];
                    if (!hours) return null;

                    return (
                      <div
                        key={day}
                        className="flex items-center justify-between px-4 py-3 bg-forest-50/50 rounded-xl border border-forest-100"
                      >
                        <span className="font-semibold text-forest-800">
                          {dayLabels[day][locale as 'en' | 'ar']}
                        </span>
                        {hours.closed ? (
                          <span className="text-sm font-medium text-red-600">
                            {locale === 'ar' ? 'مغلق' : 'Closed'}
                          </span>
                        ) : (
                          <span className="text-sm font-medium text-forest-600">
                            {formatTime12h(hours.open)} - {formatTime12h(hours.close)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* Image Gallery */}
        {facility.images && facility.images.length > 1 && (
          <div className="mb-8">
            <h3 className="font-display text-xl font-bold mb-4 text-forest-900">
              {locale === 'ar' ? 'معرض الصور' : 'Image Gallery'}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {facility.images.map((image, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                  <Image
                    src={image}
                    alt={`${facility.name[locale as 'en' | 'ar']} - Image ${index + 1}`}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                  {facility.thumbnail === image && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-sage-600 text-white text-xs font-bold rounded">
                      {locale === 'ar' ? 'رئيسية' : 'Main'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Amenities */}
        {facility.amenities && facility.amenities[locale as 'en' | 'ar'] && (
          <div className="mb-8">
            <h3 className="font-display text-2xl font-bold mb-4">
              {t('amenities')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(() => {
                const amenitiesData = facility.amenities[locale as 'en' | 'ar'];
                // Handle if amenities is already an array
                const amenitiesArray = Array.isArray(amenitiesData)
                  ? amenitiesData
                  : typeof amenitiesData === 'string'
                    ? amenitiesData.split(',')
                    : [];

                return amenitiesArray.map((amenity: string, i: number) => (
                  <Badge key={i} variant="outline">
                    {typeof amenity === 'string' ? amenity.trim() : amenity}
                  </Badge>
                ));
              })()}
            </div>
          </div>
        )}

        {/* CTA - Instagram Booking */}
        <div className="space-y-4">
          <a
            href="https://www.instagram.com/americanfamilyclub/"
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <Button
              size="lg"
              className="w-full relative bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 hover:from-forest-800 hover:via-forest-700 hover:to-forest-800 text-white shadow-xl hover:shadow-2xl hover:shadow-forest-500/30 transition-all overflow-hidden"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

              <div className="relative z-10 flex items-center justify-center gap-3">
                <Instagram className="w-6 h-6 animate-pulse" />
                <div className="text-left">
                  <div className="font-bold text-lg">
                    {locale === 'ar' ? 'احجز عبر Instagram' : 'Book via Instagram'}
                  </div>
                  <div className="text-xs opacity-90">
                    {locale === 'ar' ? 'تواصل معنا مباشرة' : 'Message us directly'}
                  </div>
                </div>
                <Send className="w-5 h-5 ml-auto" />
              </div>
            </Button>
          </a>

          <p className="text-center text-sm text-gray-600">
            {locale === 'ar'
              ? 'سنرد على رسالتك في أقرب وقت ممكن'
              : "We'll respond to your message as soon as possible"}
          </p>
        </div>
      </ModalContent>
    </Modal>
  );
}
