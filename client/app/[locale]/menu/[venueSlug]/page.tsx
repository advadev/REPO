import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { ArrowLeft, Clock, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { VenueMenu } from '@/components/features/VenueMenu';
import { venueService } from '@/lib/services';

// Mock venues data - fallback for development
const mockVenues = [
  {
    _id: '1',
    slug: 'heritage-restaurant',
    type: 'restaurant' as const,
    name: { en: 'Heritage Restaurant', ar: 'مطعم التراث' },
    description: {
      en: 'Fine dining experience featuring authentic Syrian and International cuisine in an elegant atmosphere.',
      ar: 'تجربة طعام راقية تقدم المأكولات السورية والعالمية الأصيلة في أجواء أنيقة.',
    },
    cuisine: { en: 'Syrian & International', ar: 'سوري وعالمي' },
    image: '/images/image-2.webp',
    operatingHours: {
      en: 'Daily: 12:00 PM - 11:00 PM',
      ar: 'يومياً: 12:00 ظهراً - 11:00 مساءً',
    },
    location: { en: 'Main Building - Ground Floor', ar: 'المبنى الرئيسي - الطابق الأرضي' },
    contactInfo: { phone: '+963 21 123 4567' },
  },
  {
    _id: '2',
    slug: 'members-lounge',
    type: 'cafe' as const,
    name: { en: 'Members Lounge & Café', ar: 'صالة الأعضاء والمقهى' },
    description: {
      en: 'Relax and socialize in our premium lounge serving specialty coffee, tea, and light refreshments.',
      ar: 'استرخِ واستمتع في صالتنا الفاخرة التي تقدم القهوة المختصة والشاي والمرطبات الخفيفة.',
    },
    cuisine: { en: 'Coffee & Pastries', ar: 'قهوة ومعجنات' },
    image: '/images/image-1.webp',
    operatingHours: {
      en: 'Daily: 7:00 AM - 10:00 PM',
      ar: 'يومياً: 7:00 صباحاً - 10:00 مساءً',
    },
    location: { en: 'Main Building - First Floor', ar: 'المبنى الرئيسي - الطابق الأول' },
    contactInfo: { phone: '+963 21 123 4568' },
  },
  {
    _id: '3',
    slug: 'afc-pizzeria',
    type: 'pizza' as const,
    name: { en: 'AFC Pizzeria', ar: 'بيتزا إيه إف سي' },
    description: {
      en: 'Authentic Italian wood-fired pizzas made with imported ingredients and traditional methods.',
      ar: 'بيتزا إيطالية أصيلة محضرة في فرن الحطب مع مكونات مستوردة وطرق تقليدية.',
    },
    cuisine: { en: 'Italian Pizza', ar: 'بيتزا إيطالية' },
    image: '/images/image-3.webp',
    operatingHours: {
      en: 'Daily: 11:00 AM - 11:00 PM',
      ar: 'يومياً: 11:00 صباحاً - 11:00 مساءً',
    },
    location: { en: 'Food Court Area', ar: 'منطقة مطاعم الوجبات السريعة' },
    contactInfo: { phone: '+963 21 123 4569' },
  },
  {
    _id: '4',
    slug: 'club-burger-house',
    type: 'burger' as const,
    name: { en: 'The Club Burger House', ar: 'برجر هاوس' },
    description: {
      en: 'Gourmet burgers crafted with premium beef, fresh ingredients, and signature sauces.',
      ar: 'برجر فاخر محضر من لحم البقر الممتاز، مكونات طازجة، وصلصات مميزة.',
    },
    cuisine: { en: 'Gourmet Burgers', ar: 'برجر فاخر' },
    image: '/images/image-4.webp',
    operatingHours: {
      en: 'Daily: 11:00 AM - 10:00 PM',
      ar: 'يومياً: 11:00 صباحاً - 10:00 مساءً',
    },
    location: { en: 'Food Court Area', ar: 'منطقة مطاعم الوجبات السريعة' },
    contactInfo: { phone: '+963 21 123 4570' },
  },
  {
    _id: '5',
    slug: 'morning-bakery',
    type: 'bakery' as const,
    name: { en: 'Morning Bakery', ar: 'مخبز الصباح' },
    description: {
      en: 'Freshly baked goods daily including breads, pastries, croissants, and traditional Syrian sweets.',
      ar: 'مخبوزات طازجة يومياً تشمل الخبز، المعجنات، الكرواسون، والحلويات السورية التقليدية.',
    },
    cuisine: { en: 'Bakery & Pastries', ar: 'مخبوزات ومعجنات' },
    image: '/images/image-1.webp',
    operatingHours: {
      en: 'Daily: 6:00 AM - 9:00 PM',
      ar: 'يومياً: 6:00 صباحاً - 9:00 مساءً',
    },
    location: { en: 'Main Entrance Lobby', ar: 'ردهة المدخل الرئيسي' },
    contactInfo: { phone: '+963 21 123 4571' },
  },
  {
    _id: '6',
    slug: 'fresh-juice-bar',
    type: 'juice-bar' as const,
    name: { en: 'Fresh Juice Bar', ar: 'بار العصائر الطازجة' },
    description: {
      en: 'Healthy smoothies, fresh juices, and natural beverages made from seasonal fruits and vegetables.',
      ar: 'سموذي صحي، عصائر طازجة، ومشروبات طبيعية محضرة من الفواكه والخضار الموسمية.',
    },
    cuisine: { en: 'Juices & Smoothies', ar: 'عصائر وسموذي' },
    image: '/images/image-2.webp',
    operatingHours: {
      en: 'Daily: 7:00 AM - 8:00 PM',
      ar: 'يومياً: 7:00 صباحاً - 8:00 مساءً',
    },
    location: { en: 'Sports Complex', ar: 'مجمع الألعاب الرياضية' },
    contactInfo: { phone: '+963 21 123 4572' },
  },
];

export const metadata: Metadata = {
  title: 'Venue Menu',
  description: 'View our menu at American Family Club',
};

export default async function VenueMenuPage({
  params,
}: {
  params: Promise<{ locale: string; venueSlug: string }>;
}) {
  const { locale, venueSlug } = await params;
  const t = await getTranslations('menu');

  // Fetch venue from API
  let venue;
  try {
    venue = await venueService.getById(venueSlug);
  } catch (error) {
    // Fallback to mock data in development
    venue = mockVenues.find((v) => v.slug === venueSlug);
  }

  if (!venue) {
    notFound();
  }

  // Helper to check if venue is open now (simplified - you'd use actual time checking in production)
  const isOpenNow = true; // Mock - in production, parse operatingHours and check current time

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section with Image */}
      <section className="relative min-h-[450px] md:min-h-[500px] lg:min-h-[550px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-end">
        <Image
          src={venue.image}
          alt={venue.name[locale as 'en' | 'ar']}
          fill
          className="object-cover opacity-30"
          priority
        />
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
                {locale === 'ar' ? 'العودة للقوائم' : 'Back to Venues'}
              </span>
            </Link>
          </div>
        </div>

        {/* Title & Description */}
        <div className="relative z-10 w-full pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            {/* Cuisine Badge */}
            {venue.cuisine && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-300/30 rounded-full text-sage-200 text-sm font-semibold mb-4 shadow-lg">
                <UtensilsCrossed className="w-4 h-4" />
                {venue.cuisine[locale as 'en' | 'ar']}
              </div>
            )}

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-3 leading-tight">
              {venue.name[locale as 'en' | 'ar']}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-cream-200 max-w-3xl leading-relaxed">
              {venue.description[locale as 'en' | 'ar']}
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
              <VenueMenu venueId={venue._id} locale={locale} />
            </div>

            {/* Venue Info Sidebar - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 space-y-6 sticky top-24">
                <h2 className="font-display text-xl md:text-2xl font-bold text-forest-900 mb-6">
                  {locale === 'ar' ? 'معلومات الاتصال' : 'Venue Info'}
                </h2>

                <div className="space-y-5">
                  {/* Operating Hours with Status */}
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 bg-sage-100 rounded-xl flex-shrink-0">
                      <Clock className="w-5 h-5 text-sage-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold text-forest-900">
                          {locale === 'ar' ? 'ساعات العمل' : 'Hours'}
                        </p>
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold ${
                          isOpenNow
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            isOpenNow ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          {isOpenNow
                            ? (locale === 'ar' ? 'مفتوح' : 'Open')
                            : (locale === 'ar' ? 'مغلق' : 'Closed')
                          }
                        </span>
                      </div>
                      <p className="text-forest-700 text-sm leading-relaxed">
                        {venue.operatingHours && typeof venue.operatingHours === 'object' && venue.operatingHours !== null
                          ? (() => {
                              const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
                              const todayHours = (venue.operatingHours as Record<string, { open: string; close: string; closed: boolean }>)[today];
                              if (todayHours && typeof todayHours === 'object' && !todayHours.closed) {
                                return `${todayHours.open} - ${todayHours.close}`;
                              }
                              return locale === 'ar' ? 'مغلق اليوم' : 'Closed today';
                            })()
                          : (
                            locale === 'ar' ? 'غير متاح' : 'Not available'
                          )}
                      </p>
                    </div>
                  </div>

                  {/* Location - Venues don't have location property, skip this section */}

                  {/* Phone - Only show if venue has contact info */}
                  {venue.contactInfo?.phone && (
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-sage-100 rounded-xl flex-shrink-0">
                        <Phone className="w-5 h-5 text-sage-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-forest-900 mb-1">
                          {locale === 'ar' ? 'الهاتف' : 'Phone'}
                        </p>
                        <a
                          href={`tel:${venue.contactInfo.phone}`}
                          className="text-forest-700 text-sm hover:text-sage-600 transition-colors font-medium"
                        >
                          {venue.contactInfo.phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Info */}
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
