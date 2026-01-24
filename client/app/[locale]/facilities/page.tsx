import { getTranslations } from 'next-intl/server';
import { FacilitiesGrid } from '@/components/features/FacilitiesGrid';
import { Metadata } from 'next';
import { Sparkles } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'المرافق | ملاعب بادل، مطاعم، مقاهي في حلب' : 'Facilities | Padel Courts, Restaurants, Cafes in Aleppo',
    description: isArabic
      ? 'اكتشف مرافق نادي العائلة الأمريكية في حلب: ملاعب بادل احترافية، مطاعم فاخرة، مقاهي راقية، قاعات VIP. أفضل مرافق ترفيهية في سوريا.'
      : 'Discover American Family Club facilities in Aleppo: professional padel courts, fine dining restaurants, premium cafes, VIP halls. Best entertainment facilities in Syria.',
    keywords: isArabic
      ? ['ملاعب بادل حلب', 'مطعم حلب', 'مقهى حلب', 'قاعة VIP حلب', 'مرافق ترفيهية سوريا']
      : ['padel courts Aleppo', 'restaurant Aleppo', 'cafe Aleppo', 'VIP hall Aleppo', 'entertainment facilities Syria'],
    openGraph: {
      title: isArabic ? 'مرافق نادي العائلة الأمريكية - حلب' : 'American Family Club Facilities - Aleppo',
      description: isArabic
        ? 'ملاعب بادل، مطاعم، مقاهي، قاعات VIP في حلب'
        : 'Padel courts, restaurants, cafes, VIP halls in Aleppo',
    },
  };
}

export default async function FacilitiesPage() {
  const t = await getTranslations('facilities');

  return (
    <main className="min-h-screen">
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-400/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-sage-300" />
              <span className="text-sm font-semibold text-sage-200 uppercase tracking-widest">
                World-Class Amenities
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream-50 mb-6">
              {t('title')}
            </h1>

            {/* Subtitle */}
            <p className="text-cream-200 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8">
              {t('subtitle')}
            </p>

            {/* Decorative Divider */}
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-sage-400 to-transparent mx-auto" />
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#faf9f6"/>
          </svg>
        </div>
      </section>

      {/* Facilities Content Section */}
      <section className="py-16 bg-cream-50">
        <div className="container mx-auto px-4">
          <FacilitiesGrid />
        </div>
      </section>
    </main>
  );
}
