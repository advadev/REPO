import { getTranslations } from 'next-intl/server';
import { MenuDisplay } from '@/components/features/MenuDisplay';
import { Metadata } from 'next';
import { UtensilsCrossed } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'قائمة الطعام | مطعم ومقهى حلب' : 'Menu | Restaurant & Cafe in Aleppo',
    description: isArabic
      ? 'استكشف قائمة طعام نادي العائلة الأمريكية في حلب. أطباق سورية تقليدية، مأكولات عالمية، مشروبات ساخنة وباردة. أفضل مطعم عائلي في حلب.'
      : 'Explore American Family Club menu in Aleppo. Traditional Syrian dishes, international cuisine, hot and cold beverages. Best family restaurant in Aleppo, Syria.',
    keywords: isArabic
      ? ['قائمة طعام حلب', 'مطعم سوري', 'مأكولات حلب', 'مقهى حلب', 'طعام عائلي سوريا']
      : ['Aleppo menu', 'Syrian restaurant', 'Aleppo cuisine', 'Aleppo cafe', 'family dining Syria'],
    openGraph: {
      title: isArabic ? 'قائمة الطعام - نادي العائلة الأمريكية حلب' : 'Menu - American Family Club Aleppo',
      description: isArabic
        ? 'أطباق سورية وعالمية في حلب'
        : 'Syrian and international dishes in Aleppo',
    },
  };
}

export default async function MenuPage() {
  const t = await getTranslations('menu');

  return (
    <main className="min-h-screen">
      {/* Premium Hero Section - Responsive */}
      <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
        {/* Animated Background - Hidden on mobile for performance */}
        <div className="absolute inset-0 opacity-10 hidden sm:block">
          <div className="absolute top-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-5 sm:py-2.5 bg-sage-400/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-4 sm:mb-6">
              <UtensilsCrossed className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sage-300" />
              <span className="text-xs sm:text-sm font-semibold text-sage-200 uppercase tracking-wider sm:tracking-widest">
                Culinary Excellence
              </span>
            </div>

            {/* Title - Responsive sizing */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-cream-50 mb-4 sm:mb-6">
              {t('title')}
            </h1>

            {/* Subtitle */}
            <p className="text-cream-200 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2">
              {t('subtitle')}
            </p>

            {/* Decorative Divider */}
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-sage-400 to-transparent mx-auto" />
          </div>
        </div>

        {/* Bottom Wave - Responsive */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto" preserveAspectRatio="none">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#faf9f6"/>
          </svg>
        </div>
      </section>

      {/* Menu Content Section - Responsive padding */}
      <section className="py-8 sm:py-12 md:py-16 bg-cream-50">
        <div className="container mx-auto px-4">
          <MenuDisplay />
        </div>
      </section>
    </main>
  );
}
