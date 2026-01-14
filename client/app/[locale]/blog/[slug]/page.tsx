import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { ArticleDetail } from '@/components/features/ArticleDetail';

export const metadata: Metadata = {
  title: 'Article',
  description: 'Read the latest article from American Family Club',
};

interface Props {
  params: {
    locale: string;
    slug: string;
  };
}

export default async function ArticlePage({ params }: Props) {
  return (
    <main className="min-h-screen bg-cream-50">
      <ArticleDetail slug={params.slug} locale={params.locale} />
    </main>
  );
}
