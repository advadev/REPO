import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { BlogList } from '@/components/features/BlogList';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'المدونة والأخبار | نادي العائلة الأمريكية' : 'Blog & News | American Family Club',
    description: isArabic
      ? 'آخر الأخبار والمقالات من نادي العائلة الأمريكية في حلب. تابع فعالياتنا، عروضنا، ونصائح الترفيه العائلي في سوريا.'
      : 'Latest news and articles from American Family Club in Aleppo. Follow our events, offers, and family entertainment tips in Syria.',
    keywords: isArabic
      ? ['مدونة حلب', 'أخبار نادي حلب', 'مقالات ترفيه سوريا', 'نادي العائلة الأمريكية أخبار']
      : ['Aleppo blog', 'Aleppo club news', 'Syria entertainment articles', 'American Family Club news'],
    openGraph: {
      title: isArabic ? 'المدونة - نادي العائلة الأمريكية' : 'Blog - American Family Club',
      description: isArabic ? 'آخر الأخبار من حلب' : 'Latest news from Aleppo',
    },
  };
}

export default async function BlogPage() {
  const t = await getTranslations('blog');

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-400/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-sage-300" />
              <span className="text-sm font-semibold text-sage-200 uppercase tracking-widest">
                {t('badge') || 'Blog & News'}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream-50 mb-6">
              {t('title') || 'Latest Stories'}
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-cream-200 max-w-3xl mx-auto leading-relaxed">
              {t('subtitle') || 'Discover the latest news, updates, and stories from American Family Club'}
            </p>
          </div>
        </div>

        {/* Wave SVG Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#faf9f6"/>
          </svg>
        </div>
      </section>

      {/* Blog Content */}
      <BlogList />
    </main>
  );
}
