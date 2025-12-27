'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Mail,
  Phone,
  Calendar,
  Trash2,
  Eye,
  Filter,
  MessageSquare,
  CheckCircle2,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { useInquiries, useDeleteInquiry } from '@/hooks/useInquiries';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { AdminPageWrapper } from '@/components/admin/AdminPageWrapper';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { AdminCard } from '@/components/admin/AdminCard';
import type { Inquiry } from '@/types';
import { toast } from 'sonner';
import { format, isToday } from 'date-fns';

interface InquiryDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiry: Inquiry | null;
  locale: string;
}

function InquiryDetailModal({ isOpen, onClose, inquiry, locale }: InquiryDetailModalProps) {
  if (!isOpen || !inquiry) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-dark rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-cream-200/20"
        >
          {/* Header */}
          <div className="sticky top-0 glass-dark border-b border-cream-200/20 p-6 rounded-t-3xl">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sage-500 to-sage-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {inquiry.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-cream-50">
                      {inquiry.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-cream-200">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(inquiry.createdAt), 'PPP p')}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      inquiry.isRead
                        ? 'bg-green-500/20 text-green-300 border-green-400/30'
                        : 'bg-orange-500/20 text-orange-300 border-orange-400/30'
                    }`}
                  >
                    {inquiry.isRead
                      ? locale === 'ar'
                        ? 'مقروءة'
                        : 'Read'
                      : locale === 'ar'
                      ? 'غير مقروءة'
                      : 'Unread'}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-forest-700/50 text-cream-50 hover:bg-forest-600/50 transition-colors font-semibold"
              >
                {locale === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-forest-800/50 rounded-2xl border border-cream-200/10">
                <div className="flex items-center gap-2 text-cream-300 mb-1">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm font-semibold">
                    {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </span>
                </div>
                <p className="text-cream-50 font-medium">{inquiry.email}</p>
              </div>

              {inquiry.phone && (
                <div className="p-4 bg-forest-800/50 rounded-2xl border border-cream-200/10">
                  <div className="flex items-center gap-2 text-cream-300 mb-1">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm font-semibold">
                      {locale === 'ar' ? 'الهاتف' : 'Phone'}
                    </span>
                  </div>
                  <p className="text-cream-50 font-medium" dir="ltr">
                    {inquiry.phone}
                  </p>
                </div>
              )}
            </div>

            {/* Subject */}
            <div>
              <h4 className="text-sm font-semibold text-cream-200 mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                {locale === 'ar' ? 'الموضوع' : 'Subject'}
              </h4>
              <p className="text-lg font-semibold text-cream-50 p-4 bg-sage-500/20 rounded-2xl border border-sage-400/30">
                {inquiry.subject}
              </p>
            </div>

            {/* Message */}
            <div>
              <h4 className="text-sm font-semibold text-cream-200 mb-2">
                {locale === 'ar' ? 'الرسالة' : 'Message'}
              </h4>
              <div className="p-6 bg-forest-800/50 rounded-2xl border border-cream-200/10">
                <p className="text-cream-50 whitespace-pre-wrap leading-relaxed">
                  {inquiry.message}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default function InquiriesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Inquiry | null>(null);

  // Fetch inquiries
  const { data: inquiries = [], isLoading, refetch } = useInquiries();
  const deleteMutation = useDeleteInquiry();

  // Filter and search inquiries
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inquiry) => {
      // Status filter
      if (statusFilter === 'unread' && inquiry.isRead) return false;
      if (statusFilter === 'read' && !inquiry.isRead) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          inquiry.name.toLowerCase().includes(query) ||
          inquiry.email.toLowerCase().includes(query) ||
          inquiry.subject.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [inquiries, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = inquiries.length;
    const unread = inquiries.filter((i) => !i.isRead).length;
    const read = inquiries.filter((i) => i.isRead).length;
    const today = inquiries.filter((i) => isToday(new Date(i.createdAt))).length;

    return { total, unread, read, today };
  }, [inquiries]);

  // Handle delete
  const handleDelete = async (inquiry: Inquiry) => {
    try {
      await deleteMutation.mutateAsync(inquiry._id);
      toast.success(
        locale === 'ar'
          ? 'تم حذف الاستفسار بنجاح'
          : 'Inquiry deleted successfully'
      );
      setDeleteConfirm(null);
      refetch();
    } catch (error) {
      toast.error(
        locale === 'ar'
          ? 'فشل حذف الاستفسار'
          : 'Failed to delete inquiry'
      );
    }
  };

  // Handle view (opens detail modal)
  const handleView = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    // Viewing an inquiry marks it as read automatically via the backend
    if (!inquiry.isRead) {
      setTimeout(() => refetch(), 1000); // Refresh after viewing
    }
  };

  return (
    <AdminPageWrapper
      title={locale === 'ar' ? 'إدارة الاستفسارات' : 'Inquiries Management'}
      description={
        locale === 'ar'
          ? 'عرض وإدارة استفسارات العملاء'
          : 'View and manage customer inquiries'
      }
      icon={<MessageSquare className="w-7 h-7 text-white" />}
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي الاستفسارات' : 'Total Inquiries'}
          value={stats.total}
          icon={MessageSquare}
          gradient="blue"
          delay={0.1}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'غير مقروءة' : 'Unread'}
          value={stats.unread}
          icon={Clock}
          gradient="orange"
          delay={0.2}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'مقروءة' : 'Read'}
          value={stats.read}
          icon={CheckCircle2}
          gradient="green"
          delay={0.3}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'اليوم' : "Today's"}
          value={stats.today}
          icon={TrendingUp}
          gradient="purple"
          delay={0.4}
        />
      </div>

      {/* Filters */}
      <AdminCard delay={0.5} className="mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-400" />
            <input
              type="text"
              placeholder={
                locale === 'ar'
                  ? 'البحث بالاسم أو البريد أو الموضوع...'
                  : 'Search by name, email, or subject...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-forest-800/50 border-2 border-cream-200/20 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-cream-300" />
            <div className="flex gap-2">
              {[
                { value: 'all' as const, labelEn: 'All', labelAr: 'الكل' },
                { value: 'unread' as const, labelEn: 'Unread', labelAr: 'غير مقروءة' },
                { value: 'read' as const, labelEn: 'Read', labelAr: 'مقروءة' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    statusFilter === filter.value
                      ? 'bg-gradient-to-r from-sage-500 to-sage-600 text-white shadow-lg shadow-sage-500/30'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-600/50'
                  }`}
                >
                  {locale === 'ar' ? filter.labelAr : filter.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </AdminCard>

      {/* Inquiries Table */}
      <AdminCard delay={0.6} className="overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-12 h-12 border-4 border-sage-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="text-center p-12">
            <MessageSquare className="w-16 h-16 text-cream-400 mx-auto mb-4" />
            <p className="text-cream-200 text-lg">
              {locale === 'ar' ? 'لا توجد استفسارات' : 'No inquiries found'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-forest-800/50 border-b border-cream-200/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                    {locale === 'ar' ? 'الحالة' : 'Status'}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                    {locale === 'ar' ? 'معلومات الاتصال' : 'Contact Info'}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                    {locale === 'ar' ? 'الموضوع' : 'Subject'}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                    {locale === 'ar' ? 'التاريخ' : 'Date'}
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-cream-50">
                    {locale === 'ar' ? 'الإجراءات' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredInquiries.map((inquiry, index) => (
                  <motion.tr
                    key={inquiry._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-cream-200/10 hover:bg-forest-800/30 transition-colors cursor-pointer"
                    onClick={() => handleView(inquiry)}
                  >
                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                          inquiry.isRead
                            ? 'bg-green-500/20 text-green-300 border-green-400/30'
                            : 'bg-orange-500/20 text-orange-300 border-orange-400/30'
                        }`}
                      >
                        {inquiry.isRead ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {inquiry.isRead
                          ? locale === 'ar'
                            ? 'مقروءة'
                            : 'Read'
                          : locale === 'ar'
                          ? 'جديدة'
                          : 'New'}
                      </span>
                    </td>

                    {/* Contact Info */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-cream-50">{inquiry.name}</p>
                        <div className="flex items-center gap-2 text-sm text-cream-300 mt-1">
                          <Mail className="w-3 h-3" />
                          {inquiry.email}
                        </div>
                        {inquiry.phone && (
                          <div className="flex items-center gap-2 text-sm text-cream-300 mt-1">
                            <Phone className="w-3 h-3" />
                            {inquiry.phone}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="px-6 py-4">
                      <p className="font-medium text-cream-50 line-clamp-2">
                        {inquiry.subject}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-cream-200">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(inquiry.createdAt), 'MMM dd, yyyy')}
                      </div>
                      <div className="text-xs text-cream-300 mt-1">
                        {format(new Date(inquiry.createdAt), 'h:mm a')}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleView(inquiry);
                          }}
                          className="p-2 hover:bg-sage-500/20 rounded-xl transition-colors group"
                          title={locale === 'ar' ? 'عرض' : 'View'}
                        >
                          <Eye className="w-5 h-5 text-sage-400 group-hover:text-sage-300" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteConfirm(inquiry);
                          }}
                          className="p-2 hover:bg-red-500/20 rounded-xl transition-colors group"
                          title={locale === 'ar' ? 'حذف' : 'Delete'}
                        >
                          <Trash2 className="w-5 h-5 text-red-400 group-hover:text-red-300" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>

      {/* Detail Modal */}
      <InquiryDetailModal
        isOpen={!!selectedInquiry}
        onClose={() => setSelectedInquiry(null)}
        inquiry={selectedInquiry}
        locale={locale}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        title={locale === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
        message={
          locale === 'ar'
            ? `هل أنت متأكد من حذف الاستفسار من "${deleteConfirm?.name}"؟`
            : `Are you sure you want to delete the inquiry from "${deleteConfirm?.name}"?`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteMutation.isPending}
        variant="danger"
      />
    </AdminPageWrapper>
  );
}
