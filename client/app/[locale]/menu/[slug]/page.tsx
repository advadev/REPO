'use client';

import { useParams } from 'next/navigation';
import { ArrowLeft, Clock, Phone, UtensilsCrossed, Coffee, DollarSign, Leaf, Wheat, ImageIcon, Info } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useMenuItemsByFacility } from '@/hooks/useMenu';
import { useState } from 'react';
import { getImageUrl } from '@/lib/cloudinary';

export default function FacilityMenuPage() {
  const params = useParams();
  const locale = params.locale as string;
  const slug = params.slug as string;

  // Fetch menu items and facility data
  const { data, isLoading, error } = useMenuItemsByFacility(slug);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream-50">
        {/* Loading Hero - Shorter on mobile */}
        <section className="relative min-h-[280px] sm:min-h-[350px] md:min-h-[400px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-end">
          <div className="absolute inset-0 bg-forest-900/50" />
          <div className="relative z-10 w-full pb-8 sm:pb-12">
            <div className="container mx-auto px-4">
              <div className="animate-pulse">
                <div className="h-6 sm:h-8 bg-forest-700/50 rounded-lg sm:rounded-xl w-24 sm:w-32 mb-3 sm:mb-4" />
                <div className="h-8 sm:h-12 bg-forest-700/50 rounded-lg sm:rounded-xl w-48 sm:w-64 mb-3 sm:mb-4" />
                <div className="h-4 sm:h-6 bg-forest-700/50 rounded-lg sm:rounded-xl w-64 sm:w-96 max-w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Loading Items */}
        <section className="py-6 sm:py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg animate-pulse">
                  <div className="h-32 sm:h-40 bg-forest-100 rounded-xl sm:rounded-2xl mb-3 sm:mb-4" />
                  <div className="h-5 sm:h-6 bg-forest-100 rounded-lg sm:rounded-xl w-3/4 mb-2" />
                  <div className="h-3 sm:h-4 bg-forest-100 rounded-lg sm:rounded-xl w-full mb-3 sm:mb-4" />
                  <div className="h-5 sm:h-6 bg-forest-100 rounded-lg sm:rounded-xl w-24" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  const facility = data?.facility;
  const menuItems = data?.data ?? [];

  if (error || !data || !facility) {
    return (
      <main className="min-h-screen bg-cream-50 flex items-center justify-center px-4">
        <div className="text-center p-6 sm:p-12">
          <UtensilsCrossed className="w-12 h-12 sm:w-16 sm:h-16 text-forest-300 mx-auto mb-4 sm:mb-6" />
          <h1 className="text-2xl sm:text-3xl font-bold text-forest-900 mb-3 sm:mb-4">
            {locale === 'ar' ? 'لم يتم العثور على القائمة' : 'Menu Not Found'}
          </h1>
          <p className="text-sm sm:text-base text-forest-600 mb-6 sm:mb-8">
            {locale === 'ar'
              ? 'هذا المطعم غير موجود أو ليس له قائمة'
              : 'This restaurant does not exist or has no menu'}
          </p>
          <Link
            href={`/${locale}/menu`}
            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-sage-600 text-white rounded-xl sm:rounded-2xl font-semibold hover:bg-sage-700 transition-colors text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            {locale === 'ar' ? 'العودة للقوائم' : 'Back to Menus'}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section with Image - Responsive height */}
      <section className="relative min-h-[320px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-end">
        {facility.thumbnail && (
          <Image
            src={getImageUrl(facility.thumbnail, { width: 1920, height: 800, crop: 'fill' })}
            alt={facility.name[locale as 'en' | 'ar']}
            fill
            className="object-cover opacity-30"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/50 to-transparent" />

        {/* Back Button - Fixed position on mobile */}
        <div className="absolute top-20 sm:top-24 md:top-28 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            <Link
              href={`/${locale}/menu`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all active:scale-95 shadow-lg text-sm sm:text-base"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-medium">
                {locale === 'ar' ? 'العودة' : 'Back'}
              </span>
            </Link>
          </div>
        </div>

        {/* Title & Description */}
        <div className="relative z-10 w-full pb-8 sm:pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            {/* Type Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-300/30 rounded-full text-sage-200 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 shadow-lg">
              {facility.type === 'restaurant' ? (
                <UtensilsCrossed className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Coffee className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
              {locale === 'ar'
                ? facility.type === 'restaurant'
                  ? 'مطعم'
                  : 'مقهى'
                : facility.type === 'restaurant'
                ? 'Restaurant'
                : 'Café'}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-cream-50 mb-2 sm:mb-3 leading-tight">
              {facility.name[locale as 'en' | 'ar']}
            </h1>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-cream-200 max-w-3xl leading-relaxed line-clamp-2 sm:line-clamp-none">
              {facility.description[locale as 'en' | 'ar']}
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Contact Info Bar */}
      <div className="lg:hidden sticky top-16 z-20 bg-white/95 backdrop-blur-md border-b border-forest-100 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm">
              {facility.operatingHours && (
                <div className="flex items-center gap-1.5 text-forest-700">
                  <Clock className="w-4 h-4 text-sage-500" />
                  <span className="font-medium">{locale === 'ar' ? 'مفتوح' : 'Open'}</span>
                </div>
              )}
              {facility.contactInfo?.phone && (
                <a
                  href={`tel:${facility.contactInfo.phone}`}
                  className="flex items-center gap-1.5 text-sage-600 font-medium"
                >
                  <Phone className="w-4 h-4" />
                  <span>{locale === 'ar' ? 'اتصل' : 'Call'}</span>
                </a>
              )}
            </div>
            <div className="text-xs text-forest-500">
              {menuItems.length} {locale === 'ar' ? 'صنف' : 'items'}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-12">
            {/* Menu Display - Full width on mobile, 3 cols on desktop */}
            <div className="lg:col-span-3 order-2 lg:order-1">
              {menuItems.length === 0 ? (
                <div className="text-center py-12 sm:py-20 bg-white rounded-2xl sm:rounded-3xl shadow-lg">
                  <UtensilsCrossed className="w-12 h-12 sm:w-16 sm:h-16 text-forest-300 mx-auto mb-4 sm:mb-6" />
                  <h2 className="text-xl sm:text-2xl font-bold text-forest-900 mb-3 sm:mb-4">
                    {locale === 'ar' ? 'القائمة فارغة' : 'Menu is Empty'}
                  </h2>
                  <p className="text-sm sm:text-base text-forest-600">
                    {locale === 'ar'
                      ? 'لم تتم إضافة أي أصناف بعد'
                      : 'No menu items have been added yet'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {menuItems.map((item, index) => (
                    <MenuItemCard key={item._id} item={item} locale={locale} index={index} />
                  ))}
                </div>
              )}
            </div>

            {/* Venue Info Sidebar - Hidden on mobile (shown in sticky bar instead) */}
            <div className="hidden lg:block lg:col-span-1 order-1 lg:order-2">
              <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 space-y-6 sticky top-24">
                <h2 className="font-display text-xl md:text-2xl font-bold text-forest-900 mb-6">
                  {locale === 'ar' ? 'معلومات الاتصال' : 'Contact Info'}
                </h2>

                <div className="space-y-5">
                  {/* Operating Hours */}
                  {facility.operatingHours && (
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-sage-100 rounded-xl flex-shrink-0">
                        <Clock className="w-5 h-5 text-sage-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-forest-900 mb-1">
                          {locale === 'ar' ? 'ساعات العمل' : 'Hours'}
                        </p>
                        <p className="text-forest-700 text-sm">
                          {locale === 'ar' ? 'مفتوح يومياً' : 'Open Daily'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Phone */}
                  {facility.contactInfo?.phone && (
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-sage-100 rounded-xl flex-shrink-0">
                        <Phone className="w-5 h-5 text-sage-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-forest-900 mb-1">
                          {locale === 'ar' ? 'الهاتف' : 'Phone'}
                        </p>
                        <a
                          href={`tel:${facility.contactInfo.phone}`}
                          className="text-forest-700 text-sm hover:text-sage-600 transition-colors font-medium"
                        >
                          {facility.contactInfo.phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Note */}
                <div className="pt-6 border-t border-forest-100">
                  <p className="text-sm text-forest-600 text-center">
                    {locale === 'ar'
                      ? 'للطلب أو الاستفسار، يرجى الاتصال بالنادل'
                      : 'For orders or inquiries, please contact the waiter'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// Menu Item Card Component - Mobile optimized
function MenuItemCard({
  item,
  locale,
  index,
}: {
  item: any;
  locale: string;
  index: number;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="bg-white rounded-2xl sm:rounded-3xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl transition-shadow active:scale-[0.99]"
    >
      {/* Image - Responsive height */}
      <div className="relative h-36 sm:h-44 md:h-48 bg-forest-100">
        {item.image && !imageError ? (
          <Image
            src={getImageUrl(item.image, { width: 600, height: 400, crop: 'fill' })}
            alt={item.name[locale as 'en' | 'ar']}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ImageIcon className="w-10 h-10 sm:w-12 sm:h-12 text-forest-300" />
          </div>
        )}

        {/* Availability Badge */}
        {!item.isAvailable && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-3 sm:py-1 bg-red-500 text-white text-[10px] sm:text-xs font-semibold rounded-full">
            {locale === 'ar' ? 'غير متاح' : 'Unavailable'}
          </div>
        )}

        {/* Popular Badge */}
        {item.isPopular && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-3 sm:py-1 bg-amber-500 text-white text-[10px] sm:text-xs font-semibold rounded-full">
            {locale === 'ar' ? 'مميز' : 'Popular'}
          </div>
        )}
      </div>

      {/* Content - Compact on mobile */}
      <div className="p-3.5 sm:p-5">
        <h3 className="font-display text-base sm:text-lg md:text-xl font-bold text-forest-900 mb-1.5 sm:mb-2 line-clamp-1">
          {item.name[locale as 'en' | 'ar']}
        </h3>

        {item.description?.[locale as 'en' | 'ar'] && (
          <p className="text-forest-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
            {item.description[locale as 'en' | 'ar']}
          </p>
        )}

        {/* Dietary Badges - Smaller on mobile */}
        {item.dietaryInfo && item.dietaryInfo.length > 0 && (
          <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-4">
            {item.dietaryInfo.includes('vegetarian') && (
              <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-green-100 text-green-700 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-medium">
                <Leaf className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                {locale === 'ar' ? 'نباتي' : 'Veg'}
              </span>
            )}
            {item.dietaryInfo.includes('vegan') && (
              <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-emerald-100 text-emerald-700 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-medium">
                <Leaf className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                {locale === 'ar' ? 'نباتي صرف' : 'Vegan'}
              </span>
            )}
            {item.dietaryInfo.includes('gluten-free') && (
              <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-amber-100 text-amber-700 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-medium">
                <Wheat className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                {locale === 'ar' ? 'خالي من الجلوتين' : 'GF'}
              </span>
            )}
          </div>
        )}

        {/* Price - Prominent display */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-forest-100">
          <div className="flex items-center gap-1 sm:gap-1.5 text-sage-600">
            <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="font-bold text-base sm:text-lg">${item.price.usd.toFixed(2)}</span>
          </div>
          <div className="text-forest-600 text-xs sm:text-sm font-medium">
            {item.price.syp.toLocaleString()} <span className="text-[10px] sm:text-xs">ل.س</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
