import { Metadata } from 'next';
import { ArticleDetail } from '@/components/features/ArticleDetail';

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'مقال | نادي العائلة الأمريكية' : 'Article | American Family Club',
    description: isArabic
      ? 'اقرأ آخر المقالات من نادي العائلة الأمريكية في حلب'
      : 'Read the latest article from American Family Club in Aleppo',
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;

  return (
    <main className="min-h-screen bg-cream-50">
      <ArticleDetail slug={slug} locale={locale} />
    </main>
  );
}
