'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Mail,
  Trash2,
  Filter,
  Users,
  UserCheck,
  UserX,
  Calendar,
  TrendingUp,
  Download,
} from 'lucide-react';
import { useSubscriptions, useDeleteSubscription } from '@/hooks/useSubscriptions';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Button } from '@/components/ui/Button';
import { AdminPageWrapper } from '@/components/admin/AdminPageWrapper';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { AdminCard } from '@/components/admin/AdminCard';
import type { Subscription } from '@/types';
import { toast } from 'sonner';
import { format, isToday, isThisWeek, isThisMonth } from 'date-fns';

export default function SubscriptionsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<Subscription | null>(null);

  // Fetch subscriptions
  const { data: subscriptions = [], isLoading, refetch } = useSubscriptions();
  const deleteMutation = useDeleteSubscription();

  // Filter subscriptions
  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((sub) => {
      // Status filter
      if (statusFilter === 'active' && !sub.isActive) return false;
      if (statusFilter === 'inactive' && sub.isActive) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return sub.email.toLowerCase().includes(query);
      }

      return true;
    });
  }, [subscriptions, searchQuery, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = subscriptions.length;
    const active = subscriptions.filter((s) => s.isActive).length;
    const inactive = subscriptions.filter((s) => !s.isActive).length;
    const today = subscriptions.filter((s) => isToday(new Date(s.createdAt))).length;
    const thisWeek = subscriptions.filter((s) => isThisWeek(new Date(s.createdAt))).length;
    const thisMonth = subscriptions.filter((s) => isThisMonth(new Date(s.createdAt))).length;

    return { total, active, inactive, today, thisWeek, thisMonth };
  }, [subscriptions]);

  // Handle delete
  const handleDelete = async (subscription: Subscription) => {
    try {
      await deleteMutation.mutateAsync(subscription._id);
      toast.success(
        locale === 'ar'
          ? 'تم حذف الاشتراك بنجاح'
          : 'Subscription deleted successfully'
      );
      setDeleteConfirm(null);
      refetch();
    } catch (error) {
      toast.error(
        locale === 'ar'
          ? 'فشل حذف الاشتراك'
          : 'Failed to delete subscription'
      );
    }
  };

  // Handle export to CSV
  const handleExport = () => {
    const csv = [
      ['Email', 'Status', 'Subscribed Date'],
      ...filteredSubscriptions.map((sub) => [
        sub.email,
        sub.isActive ? 'Active' : 'Inactive',
        format(new Date(sub.createdAt), 'yyyy-MM-dd HH:mm:ss'),
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subscriptions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success(
      locale === 'ar'
        ? 'تم تصدير البيانات بنجاح'
        : 'Data exported successfully'
    );
  };

  return (
    <AdminPageWrapper
      title={locale === 'ar' ? 'إدارة الاشتراكات' : 'Newsletter Subscriptions'}
      description={
        locale === 'ar'
          ? 'عرض وإدارة اشتراكات النشرة الإخبارية'
          : 'Manage newsletter subscribers'
      }
      icon={<Mail className="w-7 h-7 text-white" />}
      action={
        <Button
          onClick={handleExport}
          className="bg-gradient-to-r from-sage-500 to-forest-600 hover:from-sage-600 hover:to-forest-700 text-white"
        >
          <Download className="w-5 h-5" />
          {locale === 'ar' ? 'تصدير CSV' : 'Export CSV'}
        </Button>
      }
    >

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي الاشتراكات' : 'Total Subscriptions'}
          value={stats.total}
          icon={<Users className="w-6 h-6" />}
          gradient="blue"
          delay={0.1}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'نشط' : 'Active'}
          value={stats.active}
          icon={<UserCheck className="w-6 h-6" />}
          gradient="green"
          delay={0.2}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'غير نشط' : 'Inactive'}
          value={stats.inactive}
          icon={<UserX className="w-6 h-6" />}
          gradient="orange"
          delay={0.3}
        />

        <AdminStatCard
          title={locale === 'ar' ? 'هذا الشهر' : 'This Month'}
          value={stats.thisMonth}
          icon={<TrendingUp className="w-6 h-6" />}
          gradient="purple"
          delay={0.4}
        />
      </div>

      {/* Growth Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-sage-500 to-forest-600 rounded-3xl p-6 shadow-lg mb-8 text-white"
      >
        <h3 className="font-display text-xl font-bold mb-4">
          {locale === 'ar' ? 'نمو الاشتراكات' : 'Subscription Growth'}
        </h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold">{stats.today}</p>
            <p className="text-sm text-sage-100 mt-1">
              {locale === 'ar' ? 'اليوم' : 'Today'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{stats.thisWeek}</p>
            <p className="text-sm text-sage-100 mt-1">
              {locale === 'ar' ? 'هذا الأسبوع' : 'This Week'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{stats.thisMonth}</p>
            <p className="text-sm text-sage-100 mt-1">
              {locale === 'ar' ? 'هذا الشهر' : 'This Month'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <AdminCard delay={0.6}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cream-300" />
            <input
              type="text"
              placeholder={
                locale === 'ar'
                  ? 'البحث بالبريد الإلكتروني...'
                  : 'Search by email...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-forest-800/50 border-2 border-cream-200/20 text-cream-50 placeholder:text-cream-300 focus:border-sage-500 focus:outline-none transition-colors"
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-cream-200" />
            <div className="flex gap-2">
              {[
                { value: 'all' as const, labelEn: 'All', labelAr: 'الكل' },
                { value: 'active' as const, labelEn: 'Active', labelAr: 'نشط' },
                { value: 'inactive' as const, labelEn: 'Inactive', labelAr: 'غير نشط' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    statusFilter === filter.value
                      ? 'bg-gradient-to-r from-sage-500 to-forest-600 text-white shadow-md'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  }`}
                >
                  {locale === 'ar' ? filter.labelAr : filter.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </AdminCard>

      {/* Subscriptions Table */}
      <AdminCard delay={0.7}>
        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-12 h-12 border-4 border-sage-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredSubscriptions.length === 0 ? (
          <div className="text-center p-12">
            <Mail className="w-16 h-16 text-cream-300 mx-auto mb-4" />
            <p className="text-cream-200 text-lg">
              {locale === 'ar' ? 'لا توجد اشتراكات' : 'No subscriptions found'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-forest-800/50 border-b border-cream-200/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      #
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'تاريخ الاشتراك' : 'Subscribed Date'}
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-cream-50">
                      {locale === 'ar' ? 'الإجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubscriptions.map((subscription, index) => (
                    <motion.tr
                      key={subscription._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="border-b border-cream-200/10 hover:bg-forest-800/30 transition-colors"
                    >
                      {/* Index */}
                      <td className="px-6 py-4">
                        <span className="text-cream-200 font-medium">{index + 1}</span>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-500 to-forest-500 flex items-center justify-center text-white font-bold">
                            {subscription.email.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-cream-50">{subscription.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            subscription.isActive
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {subscription.isActive ? (
                            <UserCheck className="w-3 h-3" />
                          ) : (
                            <UserX className="w-3 h-3" />
                          )}
                          {subscription.isActive
                            ? locale === 'ar'
                              ? 'نشط'
                              : 'Active'
                            : locale === 'ar'
                            ? 'غير نشط'
                            : 'Inactive'}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-cream-200">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(subscription.createdAt), 'MMM dd, yyyy')}
                        </div>
                        <div className="text-xs text-cream-300 mt-1">
                          {format(new Date(subscription.createdAt), 'h:mm a')}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setDeleteConfirm(subscription)}
                            className="p-2 bg-forest-700/50 hover:bg-red-500/20 rounded-xl transition-colors group"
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

            {/* Results Count */}
            <div className="px-6 py-4 border-t border-cream-200/10 bg-forest-800/30">
              <p className="text-sm text-cream-200">
                {locale === 'ar'
                  ? `عرض ${filteredSubscriptions.length} من ${subscriptions.length} اشتراك`
                  : `Showing ${filteredSubscriptions.length} of ${subscriptions.length} subscriptions`}
              </p>
            </div>
          </>
        )}
      </AdminCard>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        title={locale === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
        message={
          locale === 'ar'
            ? `هل أنت متأكد من حذف الاشتراك "${deleteConfirm?.email}"؟`
            : `Are you sure you want to delete the subscription "${deleteConfirm?.email}"?`
        }
        confirmText={locale === 'ar' ? 'حذف' : 'Delete'}
        cancelText={locale === 'ar' ? 'إلغاء' : 'Cancel'}
        isLoading={deleteMutation.isPending}
        variant="danger"
      />
    </AdminPageWrapper>
  );
}
