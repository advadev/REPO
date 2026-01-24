'use client';

import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Calendar, Clock, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { getImageUrl } from '@/lib/cloudinary';

interface Article {
  _id: string;
  title: {
    en: string;
    ar: string;
  };
  slug: {
    en: string;
    ar: string;
  };
  content: {
    en: string;
    ar: string;
  };
  featuredImage: string;
  author: {
    name: string;
  };
  status: string;
  publishedAt: string;
  createdAt: string;
}

export function BlogList() {
  const locale = useLocale() as 'en' | 'ar';
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await api.get<Article[]>('/articles');
        setArticles(response);
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-200" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (articles.length === 0) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-lg">
            {locale === 'en' ? 'No articles yet. Check back soon!' : 'لا توجد مقالات حتى الآن. عد قريباً!'}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => {
            // Get slug for current locale, fallback to other locale or _id
            const articleSlug = article.slug?.[locale] || article.slug?.en || article.slug?.ar || article._id;

            return (
            <motion.article
              key={article._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/${locale}/blog/${articleSlug}`}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-forest-100">
                    {article.featuredImage ? (
                      <Image
                        src={getImageUrl(article.featuredImage, { width: 600, height: 400, crop: 'fill' })}
                        alt={article.title[locale]}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-forest-300" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(article.publishedAt || article.createdAt).toLocaleDateString(
                            locale === 'en' ? 'en-US' : 'ar-SA',
                            { month: 'short', day: 'numeric', year: 'numeric' }
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-forest-900 mb-3 group-hover:text-sage-600 transition-colors line-clamp-2">
                      {article.title[locale]}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 line-clamp-3 flex-1 mb-4">
                      {article.content[locale].substring(0, 150)}...
                    </p>

                    {/* Read More */}
                    <div className="flex items-center gap-2 text-sage-600 font-semibold group-hover:gap-3 transition-all">
                      <span>{locale === 'en' ? 'Read More' : 'اقرأ المزيد'}</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          );
          })}
        </div>
      </div>
    </section>
  );
}
