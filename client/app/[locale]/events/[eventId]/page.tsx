import { getTranslations } from 'next-intl/server';
import { EventRegistrationForm } from '@/components/features/EventRegistrationForm';
import { Metadata } from 'next';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { eventService } from '@/lib/services';

// Mock events data - fallback for development
const mockEvents = [
  {
    _id: '1',
    title: { en: 'Summer Family Festival', ar: 'مهرجان العائلة الصيفي' },
    description: {
      en: 'Join us for a day of family fun with activities, games, food, and entertainment for all ages.',
      ar: 'انضم إلينا ليوم من المرح العائلي مع الأنشطة والألعاب والطعام والترفيه لجميع الأعمار.'
    },
    image: '/images/image-1.webp',
    startDate: '2025-07-15T10:00:00',
    endDate: '2025-07-15T18:00:00',
    status: 'upcoming',
  },
  {
    _id: '2',
    title: { en: 'Padel Tournament Championship', ar: 'بطولة البادل' },
    description: {
      en: 'Annual padel tournament for club members. Register your team and compete for the championship trophy.',
      ar: 'بطولة البادل السنوية لأعضاء النادي. سجل فريقك وتنافس على كأس البطولة.'
    },
    image: '/images/image-3.webp',
    startDate: '2025-08-05T09:00:00',
    endDate: '2025-08-05T17:00:00',
    status: 'upcoming',
  },
  {
    _id: '3',
    title: { en: 'Culinary Workshop: Syrian Cuisine', ar: 'ورشة طهي: المطبخ السوري' },
    description: {
      en: 'Learn to prepare authentic Syrian dishes with our master chef. Limited spots available.',
      ar: 'تعلم تحضير الأطباق السورية الأصيلة مع الشيف المتخصص. أماكن محدودة.'
    },
    image: '/images/image-2.webp',
    startDate: '2025-07-22T14:00:00',
    endDate: '2025-07-22T17:00:00',
    status: 'upcoming',
  },
  {
    _id: '4',
    title: { en: 'Kids Summer Camp Week 1', ar: 'المخيم الصيفي للأطفال - الأسبوع الأول' },
    description: {
      en: 'Week-long summer camp for children ages 6-12 with sports, arts, crafts, and educational activities.',
      ar: 'مخيم صيفي لمدة أسبوع للأطفال من سن 6-12 سنة مع الرياضة والفنون والحرف والأنشطة التعليمية.'
    },
    image: '/images/image-4.webp',
    startDate: '2025-07-08T08:00:00',
    endDate: '2025-07-12T16:00:00',
    status: 'upcoming',
  },
  {
    _id: '5',
    title: { en: 'Live Music Night', ar: 'ليلة الموسيقى الحية' },
    description: {
      en: 'Enjoy an evening of live music performances by local and international artists.',
      ar: 'استمتع بأمسية من العروض الموسيقية الحية من قبل فنانين محليين ودوليين.'
    },
    image: '/images/image-1.webp',
    startDate: '2025-07-30T19:00:00',
    endDate: '2025-07-30T23:00:00',
    status: 'upcoming',
  },
  {
    _id: '6',
    title: { en: 'Annual Gala Dinner', ar: 'حفل العشاء السنوي' },
    description: {
      en: 'Join us for our prestigious annual gala dinner celebrating our heritage and community.',
      ar: 'انضم إلينا في حفل العشاء السنوي المرموق احتفالاً بتراثنا ومجتمعنا.'
    },
    image: '/images/image-2.webp',
    startDate: '2025-06-15T19:00:00',
    endDate: '2025-06-15T23:30:00',
    status: 'past',
  },
];

export const metadata: Metadata = {
  title: 'Event Details',
  description: 'Register for this event at American Family Club',
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; eventId: string }>;
}) {
  const { locale, eventId } = await params;
  const t = await getTranslations('events');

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

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section with Image */}
      <section className="relative h-96 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900">
        <Image
          src={event.image}
          alt={event.title[locale as 'en' | 'ar']}
          fill
          className="object-cover opacity-30"
        />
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
            <p className="text-xl text-cream-200 max-w-3xl">
              {event.description[locale as 'en' | 'ar']}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Event Details - 1 column */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
                <h2 className="font-display text-2xl font-bold text-forest-900 mb-6">
                  {locale === 'ar' ? 'تفاصيل الفعالية' : 'Event Details'}
                </h2>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <Calendar className="w-6 h-6 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'التاريخ' : 'Date'}
                    </p>
                    <p className="text-forest-700">
                      {format(startDate, 'MMMM d, yyyy')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <Clock className="w-6 h-6 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'الوقت' : 'Time'}
                    </p>
                    <p className="text-forest-700">
                      {format(startDate, 'h:mm a')} - {format(endDate, 'h:mm a')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Registration Form - 2 columns */}
            <div className="lg:col-span-2">
              <EventRegistrationForm event={event} locale={locale} isPast={isPast} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
