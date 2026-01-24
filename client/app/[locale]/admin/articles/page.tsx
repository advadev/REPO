'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  FileText,
  X,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api';
import { useEffect } from 'react';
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
  status: 'draft' | 'published';
  publishedAt: string;
  createdAt: string;
}

function ArticlesAdminContent() {
  const locale = useLocale() as 'en' | 'ar';
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Article | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: { en: '', ar: '' },
    content: { en: '', ar: '' },
    featuredImage: '',
    status: 'draft' as 'draft' | 'published',
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await api.get<Article[]>('/articles');
      setArticles(response);
    } catch (error) {
      toast.error(locale === 'ar' ? 'فشل تحميل المقالات' : 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = searchQuery
      ? article.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.title.ar.includes(searchQuery)
      : true;

    const matchesStatus = statusFilter === 'all' || article.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleOpenForm = (article?: Article) => {
    if (article) {
      setEditingArticle(article);
      setFormData({
        title: article.title,
        content: article.content,
        featuredImage: article.featuredImage,
        status: article.status,
      });
    } else {
      setEditingArticle(null);
      setFormData({
        title: { en: '', ar: '' },
        content: { en: '', ar: '' },
        featuredImage: '',
        status: 'draft',
      });
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingArticle(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingArticle) {
        await api.put(`/articles/${editingArticle._id}`, formData);
        toast.success(locale === 'ar' ? 'تم تحديث المقال بنجاح' : 'Article updated successfully');
      } else {
        await api.post('/articles', formData);
        toast.success(locale === 'ar' ? 'تم إنشاء المقال بنجاح' : 'Article created successfully');
      }
      handleCloseForm();
      fetchArticles();
    } catch (error: any) {
      toast.error(error.response?.data?.message || (locale === 'ar' ? 'فشلت العملية' : 'Operation failed'));
    }
  };

  const handleDelete = async (article: Article) => {
    try {
      await api.delete(`/articles/${article._id}`);
      toast.success(locale === 'ar' ? 'تم حذف المقال بنجاح' : 'Article deleted successfully');
      setDeleteConfirm(null);
      fetchArticles();
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل حذف المقال' : 'Failed to delete article'));
    }
  };

  const stats = {
    total: articles.length,
    published: articles.filter(a => a.status === 'published').length,
    draft: articles.filter(a => a.status === 'draft').length,
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'إدارة المقالات' : 'Articles Management'}
        description={locale === 'ar' ? 'إنشاء وإدارة محتوى المدونة' : 'Create and manage blog content'}
        icon={<BookOpen className="w-7 h-7 text-white" />}
      >
        {/* Floating Add Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-end"
        >
          <Button
            onClick={() => handleOpenForm()}
            className="bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800 shadow-2xl shadow-sage-500/50"
          >
            <Plus className="w-5 h-5 mr-2" />
            {locale === 'ar' ? 'مقال جديد' : 'New Article'}
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <AdminStatCard
            title={locale === 'ar' ? 'إجمالي المقالات' : 'Total Articles'}
            value={stats.total}
            icon={BookOpen}
            gradient="blue"
            delay={0}
          />
          <AdminStatCard
            title={locale === 'ar' ? 'منشور' : 'Published'}
            value={stats.published}
            icon={Eye}
            gradient="green"
            delay={0.1}
          />
          <AdminStatCard
            title={locale === 'ar' ? 'مسودات' : 'Drafts'}
            value={stats.draft}
            icon={FileText}
            gradient="orange"
            delay={0.2}
          />
        </div>

        {/* Search and Filters */}
        <AdminCard className="mb-8" delay={0.4}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-400" />
              <input
                type="text"
                placeholder={locale === 'ar' ? 'البحث في المقالات...' : 'Search articles...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {(['all', 'published', 'draft'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    'px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all',
                    statusFilter === status
                      ? 'bg-gradient-to-r from-sage-600 to-sage-700 text-white shadow-lg shadow-sage-500/50'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  )}
                >
                  {status === 'all'
                    ? (locale === 'ar' ? 'الكل' : 'All')
                    : status === 'published'
                    ? (locale === 'ar' ? 'منشور' : 'Published')
                    : (locale === 'ar' ? 'مسودات' : 'Drafts')
                  }
                </button>
              ))}
            </div>
          </div>
        </AdminCard>

        {/* Articles List */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-cream-200/20 border-t-sage-400 rounded-full animate-spin mb-4" />
            <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <AdminCard delay={0.5} hover={false}>
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-cream-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-cream-50 mb-2">
                {locale === 'ar' ? 'لا توجد مقالات' : 'No Articles'}
              </h3>
              <p className="text-cream-200 mb-6">
                {locale === 'ar' ? 'ابدأ بإضافة مقال جديد' : 'Start by adding a new article'}
              </p>
              <Button
                onClick={() => handleOpenForm()}
                className="bg-gradient-to-r from-sage-600 to-sage-700"
              >
                <Plus className="w-5 h-5 mr-2" />
                {locale === 'ar' ? 'مقال جديد' : 'New Article'}
              </Button>
            </div>
          </AdminCard>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredArticles.map((article, index) => (
              <AdminCard
                key={article._id}
                delay={0.5 + index * 0.05}
                className="overflow-hidden group"
              >
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="relative w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-forest-700/30">
                    {article.featuredImage ? (
                      <Image
                        src={getImageUrl(article.featuredImage, { width: 256, height: 256, crop: 'fill' })}
                        alt={article.title[locale]}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-cream-400" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-cream-50 text-lg line-clamp-2 group-hover:text-sage-300 transition-colors">
                        {article.title[locale]}
                      </h3>
                      <span
                        className={cn(
                          'px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap',
                          article.status === 'published'
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                            : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                        )}
                      >
                        {article.status === 'published'
                          ? locale === 'ar' ? 'منشور' : 'Published'
                          : locale === 'ar' ? 'مسودة' : 'Draft'}
                      </span>
                    </div>

                    <p className="text-sm text-cream-300 mb-4">
                      {new Date(article.publishedAt || article.createdAt).toLocaleDateString(
                        locale === 'en' ? 'en-US' : 'ar-SA',
                        { month: 'short', day: 'numeric', year: 'numeric' }
                      )}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-auto">
                      <Link
                        href={`/${locale}/blog/${article.slug[locale]}`}
                        target="_blank"
                        className="p-2 rounded-xl bg-forest-700/50 hover:bg-forest-700 text-cream-300 hover:text-sage-300 transition-all"
                        title={locale === 'ar' ? 'عرض' : 'View'}
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleOpenForm(article)}
                        className="p-2 rounded-xl bg-forest-700/50 hover:bg-forest-700 text-cream-300 hover:text-sage-300 transition-all"
                        title={locale === 'ar' ? 'تعديل' : 'Edit'}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(article)}
                        className="p-2 rounded-xl bg-forest-700/50 hover:bg-red-600/20 text-cream-300 hover:text-red-400 transition-all"
                        title={locale === 'ar' ? 'حذف' : 'Delete'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </AdminCard>
            ))}
          </div>
        )}

        {/* Form Modal */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={handleCloseForm}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-dark rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-cream-200/20"
              >
                <div className="sticky top-0 glass-dark border-b border-cream-200/20 p-6 flex items-center justify-between rounded-t-3xl">
                  <h2 className="text-2xl font-bold text-cream-50">
                    {editingArticle
                      ? locale === 'ar' ? 'تحرير المقال' : 'Edit Article'
                      : locale === 'ar' ? 'مقال جديد' : 'New Article'}
                  </h2>
                  <button
                    onClick={handleCloseForm}
                    className="p-2 hover:bg-forest-700/50 rounded-xl transition text-cream-300 hover:text-cream-50"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* Title EN */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}
                    </label>
                    <input
                      type="text"
                      value={formData.title.en}
                      onChange={(e) => setFormData({ ...formData, title: { ...formData.title, en: e.target.value } })}
                      className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      placeholder="Enter title in English..."
                      required
                    />
                  </div>

                  {/* Title AR */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}
                    </label>
                    <input
                      type="text"
                      value={formData.title.ar}
                      onChange={(e) => setFormData({ ...formData, title: { ...formData.title, ar: e.target.value } })}
                      className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400"
                      placeholder="أدخل العنوان بالعربية..."
                      dir="rtl"
                      required
                    />
                  </div>

                  {/* Content EN */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'المحتوى (إنجليزي)' : 'Content (English)'}
                    </label>
                    <textarea
                      value={formData.content.en}
                      onChange={(e) => setFormData({ ...formData, content: { ...formData.content, en: e.target.value } })}
                      className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400 min-h-[200px] resize-y"
                      placeholder="Write your article content in English..."
                      required
                    />
                  </div>

                  {/* Content AR */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'المحتوى (عربي)' : 'Content (Arabic)'}
                    </label>
                    <textarea
                      value={formData.content.ar}
                      onChange={(e) => setFormData({ ...formData, content: { ...formData.content, ar: e.target.value } })}
                      className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50 placeholder:text-cream-400 min-h-[200px] resize-y"
                      placeholder="اكتب محتوى المقال بالعربية..."
                      dir="rtl"
                      required
                    />
                  </div>

                  {/* Featured Image */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'الصورة البارزة' : 'Featured Image'}
                    </label>
                    <ImageUpload
                      value={formData.featuredImage}
                      onChange={(url) => setFormData({ ...formData, featuredImage: Array.isArray(url) ? url[0] || '' : url })}
                      folder="articles"
                      label={locale === 'ar' ? 'صورة المقال' : 'Article Image'}
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-semibold text-cream-200 mb-2">
                      {locale === 'ar' ? 'الحالة' : 'Status'}
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
                      className="w-full px-4 py-3 bg-forest-800/50 border border-cream-200/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-400 text-cream-50"
                    >
                      <option value="draft">{locale === 'ar' ? 'مسودة' : 'Draft'}</option>
                      <option value="published">{locale === 'ar' ? 'منشور' : 'Published'}</option>
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-sage-600 to-sage-700 hover:from-sage-700 hover:to-sage-800"
                    >
                      {editingArticle
                        ? locale === 'ar' ? 'تحديث المقال' : 'Update Article'
                        : locale === 'ar' ? 'إنشاء المقال' : 'Create Article'}
                    </Button>
                    <button
                      type="button"
                      onClick={handleCloseForm}
                      className="flex-1 px-6 py-3 bg-forest-700/50 hover:bg-forest-700 text-cream-200 hover:text-cream-50 font-semibold rounded-xl transition-all"
                    >
                      {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation */}
        {deleteConfirm && (
          <ConfirmDialog
            isOpen={!!deleteConfirm}
            title={locale === 'ar' ? 'حذف المقال' : 'Delete Article'}
            message={
              locale === 'ar'
                ? `هل أنت متأكد من حذف "${deleteConfirm.title.ar}"؟`
                : `Are you sure you want to delete "${deleteConfirm.title.en}"?`
            }
            confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
            cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
            onConfirm={() => handleDelete(deleteConfirm)}
            onClose={() => setDeleteConfirm(null)}
            variant="danger"
          />
        )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}

export default function ArticlesAdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <ArticlesAdminContent />
    </ProtectedRoute>
  );
}
