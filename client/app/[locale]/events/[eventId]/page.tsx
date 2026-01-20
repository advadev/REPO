import { Metadata } from 'next';
import { Calendar, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { eventService } from '@/lib/services';
import { EventImageGallery } from '@/components/features/EventImageGallery';

// Mock events data - fallback for development
const mockEvents = [
  {
    _id: '1',
    title: { en: 'Summer Family Festival', ar: 'مهرجان العائلة الصيفي' },
    description: {
      en: 'Join us for a day of family fun with activities, games, food, and entertainment for all ages.',
      ar: 'انضم إلينا ليوم من المرح العائلي مع الأنشطة والألعاب والطعام والترفيه لجميع الأعمار.'
    },
    images: ['/images/image-1.webp', '/images/image-2.webp'],
    thumbnail: '/images/image-1.webp',
    startDate: '2025-07-15',
    endDate: '2025-07-15',
    status: 'upcoming',
  },
  {
    _id: '2',
    title: { en: 'Padel Tournament Championship', ar: 'بطولة البادل' },
    description: {
      en: 'Annual padel tournament for club members. Register your team and compete for the championship trophy.',
      ar: 'بطولة البادل السنوية لأعضاء النادي. سجل فريقك وتنافس على كأس البطولة.'
    },
    images: ['/images/image-3.webp'],
    thumbnail: '/images/image-3.webp',
    startDate: '2025-08-05',
    endDate: '2025-08-05',
    status: 'upcoming',
  },
  {
    _id: '3',
    title: { en: 'Culinary Workshop: Syrian Cuisine', ar: 'ورشة طهي: المطبخ السوري' },
    description: {
      en: 'Learn to prepare authentic Syrian dishes with our master chef. Limited spots available.',
      ar: 'تعلم تحضير الأطباق السورية الأصيلة مع الشيف المتخصص. أماكن محدودة.'
    },
    images: ['/images/image-2.webp'],
    thumbnail: '/images/image-2.webp',
    startDate: '2025-07-22',
    endDate: '2025-07-22',
    status: 'upcoming',
  },
  {
    _id: '4',
    title: { en: 'Kids Summer Camp Week 1', ar: 'المخيم الصيفي للأطفال - الأسبوع الأول' },
    description: {
      en: 'Week-long summer camp for children ages 6-12 with sports, arts, crafts, and educational activities.',
      ar: 'مخيم صيفي لمدة أسبوع للأطفال من سن 6-12 سنة مع الرياضة والفنون والحرف والأنشطة التعليمية.'
    },
    images: ['/images/image-4.webp'],
    thumbnail: '/images/image-4.webp',
    startDate: '2025-07-08',
    endDate: '2025-07-12',
    status: 'upcoming',
  },
  {
    _id: '5',
    title: { en: 'Live Music Night', ar: 'ليلة الموسيقى الحية' },
    description: {
      en: 'Enjoy an evening of live music performances by local and international artists.',
      ar: 'استمتع بأمسية من العروض الموسيقية الحية من قبل فنانين محليين ودوليين.'
    },
    images: ['/images/image-1.webp'],
    thumbnail: '/images/image-1.webp',
    startDate: '2025-07-30',
    endDate: '2025-07-30',
    status: 'upcoming',
  },
  {
    _id: '6',
    title: { en: 'Annual Gala Dinner', ar: 'حفل العشاء السنوي' },
    description: {
      en: 'Join us for our prestigious annual gala dinner celebrating our heritage and community.',
      ar: 'انضم إلينا في حفل العشاء السنوي المرموق احتفالاً بتراثنا ومجتمعنا.'
    },
    images: ['/images/image-2.webp'],
    thumbnail: '/images/image-2.webp',
    startDate: '2025-06-15',
    endDate: '2025-06-15',
    status: 'past',
  },
];

export const metadata: Metadata = {
  title: 'Event Details',
  description: 'View event details at American Family Club',
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; eventId: string }>;
}) {
  const { locale, eventId } = await params;

  // Fetch event from API
  let event;
  try {
    event = await eventService.getById(eventId);
  } catch (error) {
    // Fallback to mock data in development
    event = mockEvents.find((e) => e._id === eventId);
  }

  if (!event) {
    notFound();
  }

  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);
  const isPast = event.status === 'past';
  // Fallback to first image in images array
  const heroImage = event.thumbnail || event.images?.[0];

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section with Thumbnail */}
      <section className="relative h-96 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900">
        {heroImage && (
          <Image
            src={heroImage}
            alt={event.title[locale as 'en' | 'ar']}
            fill
            className="object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 to-transparent" />

        {/* Back Button */}
        <div className="absolute top-32 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            <Link
              href={`/${locale}/events`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {locale === 'ar' ? 'العودة للفعاليات' : 'Back to Events'}
            </Link>
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 pb-12">
          <div className="container mx-auto px-4">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-3">
              {event.title[locale as 'en' | 'ar']}
            </h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Event Details Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">
              {/* Status Badge */}
              {isPast ? (
                <span className="inline-flex items-center px-4 py-2 bg-forest-100 rounded-full text-sm font-semibold text-forest-700">
                  {locale === 'ar' ? 'فعالية منتهية' : 'Past Event'}
                </span>
              ) : (
                <span className="inline-flex items-center px-4 py-2 bg-sage-100 rounded-full text-sm font-semibold text-sage-700">
                  {locale === 'ar' ? 'فعالية قادمة' : 'Upcoming Event'}
                </span>
              )}

              {/* Date */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sage-100 rounded-xl">
                  <Calendar className="w-6 h-6 text-sage-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-forest-900 mb-1">
                    {locale === 'ar' ? 'التاريخ' : 'Date'}
                  </p>
                  <p className="text-lg text-forest-700">
                    {format(startDate, 'MMMM d, yyyy')}
                    {startDate.getTime() !== endDate.getTime() && (
                      <> - {format(endDate, 'MMMM d, yyyy')}</>
                    )}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="font-display text-xl font-bold text-forest-900 mb-4">
                  {locale === 'ar' ? 'عن الفعالية' : 'About the Event'}
                </h2>
                <p className="text-forest-700 leading-relaxed text-lg">
                  {event.description[locale as 'en' | 'ar']}
                </p>
              </div>

              {/* Back to Events Button */}
              <div className="pt-4 border-t border-forest-100">
                <Link
                  href={`/${locale}/events`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {locale === 'ar' ? 'عرض جميع الفعاليات' : 'View All Events'}
                </Link>
              </div>
            </div>

            {/* Image Gallery */}
            {event.images && event.images.length > 0 && (
              <div className="bg-white rounded-3xl shadow-xl p-8">
                <div className="flex items-center gap-2 mb-6">
                  <h2 className="font-display text-xl font-bold text-forest-900">
                    {locale === 'ar' ? 'صور الفعالية' : 'Event Gallery'}
                  </h2>
                  <span className="text-sm text-forest-500">
                    ({locale === 'ar' ? 'انقر للتكبير' : 'Click to enlarge'})
                  </span>
                </div>
                <EventImageGallery
                  images={event.images}
                  title={event.title[locale as 'en' | 'ar']}
                  thumbnail={event.thumbnail}
                  locale={locale}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
