'use client';

import { useParams } from 'next/navigation';
import { ArrowLeft, Clock, Phone, UtensilsCrossed, Coffee, DollarSign, Leaf, Wheat, ImageIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
        {/* Loading Hero */}
        <section className="relative min-h-[400px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-end">
          <div className="absolute inset-0 bg-forest-900/50" />
          <div className="relative z-10 w-full pb-12">
            <div className="container mx-auto px-4">
              <div className="animate-pulse">
                <div className="h-8 bg-forest-700/50 rounded-xl w-32 mb-4" />
                <div className="h-12 bg-forest-700/50 rounded-xl w-64 mb-4" />
                <div className="h-6 bg-forest-700/50 rounded-xl w-96" />
              </div>
            </div>
          </div>
        </section>

        {/* Loading Items */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl p-6 shadow-lg animate-pulse">
                  <div className="h-40 bg-forest-100 rounded-2xl mb-4" />
                  <div className="h-6 bg-forest-100 rounded-xl w-3/4 mb-2" />
                  <div className="h-4 bg-forest-100 rounded-xl w-full mb-4" />
                  <div className="h-6 bg-forest-100 rounded-xl w-24" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center p-12">
          <UtensilsCrossed className="w-16 h-16 text-forest-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-forest-900 mb-4">
            {locale === 'ar' ? 'لم يتم العثور على القائمة' : 'Menu Not Found'}
          </h1>
          <p className="text-forest-600 mb-8">
            {locale === 'ar'
              ? 'هذا المطعم غير موجود أو ليس له قائمة'
              : 'This restaurant does not exist or has no menu'}
          </p>
          <Link
            href={`/${locale}/menu`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-sage-600 text-white rounded-2xl font-semibold hover:bg-sage-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            {locale === 'ar' ? 'العودة للقوائم' : 'Back to Menus'}
          </Link>
        </div>
      </main>
    );
  }

  const { facility, data: menuItems } = data;

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section with Image */}
      <section className="relative min-h-[450px] md:min-h-[500px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-end">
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

        {/* Back Button */}
        <div className="absolute top-24 md:top-28 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            <Link
              href={`/${locale}/menu`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-medium">
                {locale === 'ar' ? 'العودة للقوائم' : 'Back to Menus'}
              </span>
            </Link>
          </div>
        </div>

        {/* Title & Description */}
        <div className="relative z-10 w-full pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            {/* Type Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-300/30 rounded-full text-sage-200 text-sm font-semibold mb-4 shadow-lg">
              {facility.type === 'restaurant' ? (
                <UtensilsCrossed className="w-4 h-4" />
              ) : (
                <Coffee className="w-4 h-4" />
              )}
              {locale === 'ar'
                ? facility.type === 'restaurant'
                  ? 'مطعم'
                  : 'مقهى'
                : facility.type === 'restaurant'
                ? 'Restaurant'
                : 'Café'}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-3 leading-tight">
              {facility.name[locale as 'en' | 'ar']}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-cream-200 max-w-3xl leading-relaxed">
              {facility.description[locale as 'en' | 'ar']}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8 md:py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Menu Display - Full width on mobile, 3 cols on desktop */}
            <div className="lg:col-span-3">
              {menuItems.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
                  <UtensilsCrossed className="w-16 h-16 text-forest-300 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-forest-900 mb-4">
                    {locale === 'ar' ? 'القائمة فارغة' : 'Menu is Empty'}
                  </h2>
                  <p className="text-forest-600">
                    {locale === 'ar'
                      ? 'لم تتم إضافة أي أصناف بعد'
                      : 'No menu items have been added yet'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {menuItems.map((item, index) => (
                    <MenuItemCard key={item._id} item={item} locale={locale} index={index} />
                  ))}
                </div>
              )}
            </div>

            {/* Venue Info Sidebar - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:block lg:col-span-1">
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

// Menu Item Card Component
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
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Image */}
      <div className="relative h-48 bg-forest-100">
        {item.image && !imageError ? (
          <Image
            src={getImageUrl(item.image, { width: 600, height: 400, crop: 'fill' })}
            alt={item.name[locale as 'en' | 'ar']}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ImageIcon className="w-12 h-12 text-forest-300" />
          </div>
        )}

        {/* Availability Badge */}
        {!item.isAvailable && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
            {locale === 'ar' ? 'غير متاح' : 'Unavailable'}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-forest-900 mb-2">
          {item.name[locale as 'en' | 'ar']}
        </h3>

        {item.description && (
          <p className="text-forest-600 text-sm mb-4 line-clamp-2">
            {item.description[locale as 'en' | 'ar']}
          </p>
        )}

        {/* Dietary Badges */}
        {item.dietaryInfo && item.dietaryInfo.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.dietaryInfo.includes('vegetarian') && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium">
                <Leaf className="w-3 h-3" />
                {locale === 'ar' ? 'نباتي' : 'Veg'}
              </span>
            )}
            {item.dietaryInfo.includes('vegan') && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium">
                <Leaf className="w-3 h-3" />
                {locale === 'ar' ? 'نباتي صرف' : 'Vegan'}
              </span>
            )}
            {item.dietaryInfo.includes('gluten-free') && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-medium">
                <Wheat className="w-3 h-3" />
                {locale === 'ar' ? 'خالي من الجلوتين' : 'GF'}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-forest-100">
          <div className="flex items-center gap-1.5 text-sage-600">
            <DollarSign className="w-4 h-4" />
            <span className="font-bold text-lg">${item.price.usd.toFixed(2)}</span>
          </div>
          <div className="text-forest-600 text-sm font-medium">
            {item.price.syp.toLocaleString()} <span className="text-xs">ل.س</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
