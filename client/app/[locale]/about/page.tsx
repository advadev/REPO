import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { Heart, Globe, Users, Target, Star, Sparkles, Award, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { OurStory } from '@/components/features/OurStory';
import { MissionValues } from '@/components/features/MissionValues';
import { FoundersSection } from '@/components/features/FoundersSection';
import { PhotoGallery } from '@/components/features/PhotoGallery';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'من نحن | نادي العائلة الأمريكية حلب' : 'About Us | American Family Club Aleppo',
    description: isArabic
      ? 'تعرف على قصة نادي العائلة الأمريكية في حلب. نادي عائلي راقي يقدم أفضل الخدمات الترفيهية والرياضية في سوريا منذ سنوات.'
      : 'Learn about American Family Club story in Aleppo. A premium family club offering the best entertainment and sports services in Syria for years.',
    keywords: isArabic
      ? ['من نحن', 'نادي العائلة الأمريكية', 'تاريخ النادي حلب', 'أفضل نادي سوريا']
      : ['about us', 'American Family Club', 'club history Aleppo', 'best club Syria'],
    openGraph: {
      title: isArabic ? 'من نحن - نادي العائلة الأمريكية' : 'About Us - American Family Club',
      description: isArabic ? 'قصتنا في حلب، سوريا' : 'Our story in Aleppo, Syria',
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('about');

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative min-h-[500px] md:min-h-[600px] bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/patterns/dots.svg')] bg-repeat" />
        </div>

        {/* Animated Background Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-sage-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-300/30 rounded-full text-sage-200 text-sm font-semibold mb-6 shadow-lg">
              <Heart className="w-4 h-4" />
              {locale === 'ar' ? 'قصتنا' : 'Our Story'}
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream-50 mb-6 leading-tight">
              {locale === 'ar'
                ? 'إعادة بناء سوريا بمعايير عالمية'
                : 'Bringing World-Class Standards to Syria'}
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-cream-200 mb-8 leading-relaxed max-w-3xl mx-auto">
              {locale === 'ar'
                ? 'من الغرب إلى سوريا - رحلة ثلاثة مؤسسين لإنشاء مكان استثنائي'
                : 'From the West to Syria - A journey of three founders to create something exceptional'}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-12 max-w-2xl mx-auto mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-2">3</div>
                <div className="text-sm text-cream-300">{locale === 'ar' ? 'المؤسسون' : 'Founders'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-2">1</div>
                <div className="text-sm text-cream-300">{locale === 'ar' ? 'الرؤية' : 'Vision'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-sage-300 mb-2">∞</div>
                <div className="text-sm text-cream-300">{locale === 'ar' ? 'الإمكانيات' : 'Possibilities'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16 md:h-24 fill-cream-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <OurStory locale={locale} />

      {/* Mission & Values Section */}
      <MissionValues locale={locale} />

      {/* Founders Section */}
      <FoundersSection locale={locale} />

      {/* Photo Gallery */}
      <PhotoGallery locale={locale} />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/patterns/dots.svg')] bg-repeat" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-300/30 rounded-full text-sage-200 text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            {locale === 'ar' ? 'انضم إلينا' : 'Join Us'}
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-cream-50 mb-6">
            {locale === 'ar'
              ? 'كن جزءاً من شيء استثنائي'
              : 'Be Part of Something Exceptional'}
          </h2>

          <p className="text-lg md:text-xl text-cream-200 mb-8 max-w-2xl mx-auto">
            {locale === 'ar'
              ? 'نحن نبني أكثر من مجرد نادي - نحن نبني مجتمع ومستقبل'
              : 'We\'re building more than a club - we\'re building a community and a future'}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`/${locale}/contact`}
              className="px-8 py-4 bg-gradient-to-r from-sage-600 to-sage-500 hover:from-sage-500 hover:to-sage-400 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </a>
            <a
              href={`/${locale}/facilities`}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl transition-all border border-white/30"
            >
              {locale === 'ar' ? 'استكشف المرافق' : 'Explore Facilities'}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
