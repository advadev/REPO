'use client';

import { useState } from 'react';
import { Modal, ModalContent } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import Image from 'next/image';
import { Clock, Instagram, Send, X, MapPin, Sparkles, Expand } from 'lucide-react';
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
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!facility) return null;

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Enhanced Close Button - More Prominent */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition-all duration-300 group hover:scale-110"
        aria-label="Close"
      >
        <X className="w-6 h-6 text-forest-900 group-hover:text-red-600 transition-colors" />
      </button>

      {/* Main Thumbnail Image with Gradient Overlay */}
      <div
        className="relative h-[280px] sm:h-[350px] md:h-[420px] lg:h-[500px] overflow-hidden cursor-pointer group"
        onClick={() => handleImageClick(0)}
      >
        <Image
          src={facility.thumbnail || facility.images[0] || '/images/placeholder.jpg'}
          alt={facility.name[locale as 'en' | 'ar']}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
        />

        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Expand Icon on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
          <div className="p-4 rounded-full bg-white/90 backdrop-blur-sm shadow-2xl">
            <Expand className="w-8 h-8 text-forest-900" />
          </div>
        </div>

        {/* Facility Type Badge */}
        <div className="absolute top-6 left-6">
          <Badge className="text-base px-4 py-2 bg-white/95 backdrop-blur-sm shadow-xl capitalize font-bold">
            {facility.type}
          </Badge>
        </div>

        {/* Facility Title on Image */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
            {facility.name[locale as 'en' | 'ar']}
          </h2>
        </div>
      </div>

      <ModalContent className="space-y-8">
        {/* Description */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-sage-600" />
            <h3 className="text-sm font-bold text-sage-600 uppercase tracking-wider">
              {locale === 'ar' ? 'عن المرفق' : 'About'}
            </h3>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            {facility.description[locale as 'en' | 'ar']}
          </p>
        </div>

        {/* Operating Hours */}
        {facility.operatingHours && Object.keys(facility.operatingHours).length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-sage-600" />
              <h3 className="text-sm font-bold text-sage-600 uppercase tracking-wider">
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
                  <div className="flex items-center justify-between px-6 py-4 bg-sage-50 rounded-2xl border border-sage-200 shadow-sm">
                    <span className="font-bold text-forest-800 text-lg">
                      {locale === 'ar' ? 'يومياً' : 'Daily'}
                    </span>
                    {firstDay.closed ? (
                      <span className="text-base font-semibold text-red-600 px-4 py-1 bg-red-50 rounded-lg">
                        {locale === 'ar' ? 'مغلق' : 'Closed'}
                      </span>
                    ) : (
                      <span className="text-base font-semibold text-forest-700 px-4 py-1 bg-forest-100 rounded-lg">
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
                        className="flex items-center justify-between px-4 py-3 bg-sage-50 rounded-xl border border-sage-200 hover:shadow-md transition-shadow"
                      >
                        <span className="font-semibold text-forest-800">
                          {dayLabels[day][locale as 'en' | 'ar']}
                        </span>
                        {hours.closed ? (
                          <span className="text-sm font-semibold text-red-600 px-3 py-1 bg-red-50 rounded-lg">
                            {locale === 'ar' ? 'مغلق' : 'Closed'}
                          </span>
                        ) : (
                          <span className="text-sm font-semibold text-forest-700 px-3 py-1 bg-forest-100 rounded-lg">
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
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-sage-600" />
              <h3 className="text-sm font-bold text-sage-600 uppercase tracking-wider">
                {locale === 'ar' ? 'معرض الصور' : 'Image Gallery'}
              </h3>
              <span className="text-xs text-gray-500 ml-2">
                ({locale === 'ar' ? 'انقر للتكبير' : 'Click to enlarge'})
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {facility.images.map((image, index) => (
                <div
                  key={index}
                  onClick={() => handleImageClick(index)}
                  className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <Image
                    src={image}
                    alt={`${facility.name[locale as 'en' | 'ar']} - Image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

                  {/* Expand Icon on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-xl">
                      <Expand className="w-5 h-5 text-forest-900" />
                    </div>
                  </div>

                  {facility.thumbnail === image && (
                    <div className="absolute top-2 left-2 px-3 py-1.5 bg-sage-600 text-white text-xs font-bold rounded-lg shadow-lg">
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
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-sage-600" />
              <h3 className="text-sm font-bold text-sage-600 uppercase tracking-wider">
                {t('amenities')}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {(() => {
                const amenitiesData = facility.amenities[locale as 'en' | 'ar'];
                // Handle if amenities is already an array
                const amenitiesArray = Array.isArray(amenitiesData)
                  ? amenitiesData
                  : typeof amenitiesData === 'string'
                    ? amenitiesData.split(',')
                    : [];

                return amenitiesArray.map((amenity: string, i: number) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-4 py-2 bg-sage-50 border border-sage-200 text-forest-700 text-sm font-medium rounded-xl hover:bg-sage-100 transition-colors"
                  >
                    {typeof amenity === 'string' ? amenity.trim() : amenity}
                  </span>
                ));
              })()}
            </div>
          </div>
        )}

        {/* CTA - Instagram Booking */}
        <div className="space-y-4 pt-4 border-t border-gray-200">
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

        {/* Bottom Close Button */}
        <div className="pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            {locale === 'ar' ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </ModalContent>

      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={facility.images || []}
        currentIndex={currentImageIndex}
        onNavigate={setCurrentImageIndex}
        alt={facility.name[locale as 'en' | 'ar']}
      />
    </Modal>
  );
}
