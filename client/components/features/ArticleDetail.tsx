'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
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
    email: string;
  };
  status: string;
  publishedAt: string;
  createdAt: string;
}

interface Props {
  slug: string;
  locale: string;
}

export function ArticleDetail({ slug, locale }: Props) {
  const currentLocale = locale as 'en' | 'ar';
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      // Validate slug before making API call
      if (!slug || slug === 'undefined') {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        // Check if slug looks like a MongoDB ObjectId (24 character hex string)
        const isObjectId = /^[a-f\d]{24}$/i.test(slug);

        let response: Article;
        if (isObjectId) {
          // Fetch by ID for backwards compatibility
          response = await api.get<Article>(`/articles/${slug}`);
        } else {
          // Fetch by slug
          response = await api.get<Article>(`/articles/slug/${locale}/${slug}`);
        }
        setArticle(response);
      } catch (err) {
        console.error('Failed to fetch article:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug, locale]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-6" />
          <div className="h-96 bg-gray-200 rounded-2xl mb-8" />
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {currentLocale === 'en' ? 'Article Not Found' : 'المقال غير موجود'}
        </h1>
        <p className="text-gray-600 mb-8">
          {currentLocale === 'en'
            ? 'The article you are looking for does not exist or has been removed.'
            : 'المقال الذي تبحث عنه غير موجود أو تم إزالته.'}
        </p>
        <Link
          href={`/${currentLocale}/blog`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-forest-900 text-white rounded-lg hover:bg-forest-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {currentLocale === 'en' ? 'Back to Blog' : 'العودة للمدونة'}
        </Link>
      </div>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-32"
    >
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href={`/${currentLocale}/blog`}
          className="inline-flex items-center gap-2 text-sage-600 hover:text-sage-700 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {currentLocale === 'en' ? 'Back to Blog' : 'العودة للمدونة'}
        </Link>

        {/* Meta Info */}
        <div className="flex items-center gap-6 text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date(article.publishedAt || article.createdAt).toLocaleDateString(
                currentLocale === 'en' ? 'en-US' : 'ar-SA',
                { month: 'long', day: 'numeric', year: 'numeric' }
              )}
            </span>
          </div>
          {article.author?.name && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{article.author.name}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-forest-900 mb-8 leading-tight">
          {article.title[currentLocale]}
        </h1>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden mb-12">
            <Image
              src={getImageUrl(article.featuredImage, { width: 1200, height: 800, crop: 'fill' })}
              alt={article.title[currentLocale]}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div
            className="text-gray-700 leading-relaxed whitespace-pre-wrap"
            style={{ lineHeight: '1.8' }}
          >
            {article.content[currentLocale]}
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-gray-200" />

        {/* Author Card */}
        {article.author?.name && (
          <div className="bg-sage-50 rounded-2xl p-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-forest-900 flex items-center justify-center text-white text-2xl font-bold">
                {article.author.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-lg text-forest-900 mb-1">{article.author.name}</h3>
                <p className="text-gray-600">
                  {currentLocale === 'en' ? 'Article Author' : 'كاتب المقال'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}
