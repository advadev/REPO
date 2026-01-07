'use client';

import { useState, useMemo, use } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  Filter,
  Download,
  ArrowUp,
  ArrowDown,
  Plus,
} from 'lucide-react';
import Link from 'next/link';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { useCashIncomeDashboard, useCashIncomeByFacility, useCashIncomeSummary, useCashIncomeByRange } from '@/hooks';
import { useAuth } from '@/lib/contexts/AuthContext';
import { format, startOfDay, endOfDay, subDays } from 'date-fns';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { exportCashIncomeToCSV, exportCashIncomeByFacilityToCSV } from '@/lib/utils/csvExport';

type DateFilter = 'today' | 'yesterday' | 'last7days' | 'last30days' | 'custom';

export default function CashIncomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const { user } = useAuth();
  const [dateFilter, setDateFilter] = useState<DateFilter>('today');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Get dashboard stats (for quick view)
  const { data: dashboard, isLoading: dashboardLoading } = useCashIncomeDashboard();

  // Calculate date range based on filter
  const dateRange = useMemo(() => {
    const now = new Date();

    switch (dateFilter) {
      case 'today':
        return {
          start: format(startOfDay(now), 'yyyy-MM-dd'),
          end: format(endOfDay(now), 'yyyy-MM-dd'),
        };
      case 'yesterday':
        return {
          start: format(startOfDay(subDays(now, 1)), 'yyyy-MM-dd'),
          end: format(endOfDay(subDays(now, 1)), 'yyyy-MM-dd'),
        };
      case 'last7days':
        return {
          start: format(startOfDay(subDays(now, 7)), 'yyyy-MM-dd'),
          end: format(endOfDay(now), 'yyyy-MM-dd'),
        };
      case 'last30days':
        return {
          start: format(startOfDay(subDays(now, 30)), 'yyyy-MM-dd'),
          end: format(endOfDay(now), 'yyyy-MM-dd'),
        };
      case 'custom':
        return {
          start: customStartDate,
          end: customEndDate,
        };
      default:
        return {
          start: format(startOfDay(now), 'yyyy-MM-dd'),
          end: format(endOfDay(now), 'yyyy-MM-dd'),
        };
    }
  }, [dateFilter, customStartDate, customEndDate]);

  // Get data for selected date range
  const { data: byFacility, isLoading: facilityLoading } = useCashIncomeByFacility(
    dateRange.start,
    dateRange.end
  );
  const { data: summary, isLoading: summaryLoading } = useCashIncomeSummary(
    dateRange.start,
    dateRange.end
  );
  const { data: detailedRecords } = useCashIncomeByRange(
    dateRange.start,
    dateRange.end
  );

  // Calculate comparison with yesterday
  const comparison = useMemo(() => {
    if (!dashboard) return null;

    const todayUsd = dashboard.today.totalUsd;
    const yesterdayUsd = dashboard.yesterday.totalUsd;

    if (yesterdayUsd === 0) return null;

    const change = ((todayUsd - yesterdayUsd) / yesterdayUsd) * 100;

    return {
      value: Math.abs(Math.round(change)),
      isPositive: change > 0,
    };
  }, [dashboard]);

  const handleExportDetailed = () => {
    try {
      if (!detailedRecords || detailedRecords.length === 0) {
        toast.error(locale === 'ar' ? 'لا توجد بيانات للتصدير' : 'No data to export');
        return;
      }

      const filterLabel = dateFilterOptions.find(opt => opt.value === dateFilter);
      const filename = `cash-income-detailed-${dateFilter === 'custom' ? `${dateRange.start}-to-${dateRange.end}` : filterLabel?.labelEn.toLowerCase().replace(/\s+/g, '-')}`;

      exportCashIncomeToCSV(detailedRecords, filename);
      toast.success(locale === 'ar' ? 'تم تصدير البيانات بنجاح' : 'Data exported successfully');
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل تصدير البيانات' : 'Failed to export data'));
    }
  };

  const handleExportSummary = () => {
    try {
      if (!byFacility || byFacility.length === 0) {
        toast.error(locale === 'ar' ? 'لا توجد بيانات للتصدير' : 'No data to export');
        return;
      }

      const filterLabel = dateFilterOptions.find(opt => opt.value === dateFilter);
      const filename = `cash-income-summary-${dateFilter === 'custom' ? `${dateRange.start}-to-${dateRange.end}` : filterLabel?.labelEn.toLowerCase().replace(/\s+/g, '-')}`;

      exportCashIncomeByFacilityToCSV(byFacility, filename);
      toast.success(locale === 'ar' ? 'تم تصدير الملخص بنجاح' : 'Summary exported successfully');
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل تصدير الملخص' : 'Failed to export summary'));
    }
  };

  const dateFilterOptions = [
    { value: 'today' as const, labelEn: 'Today', labelAr: 'اليوم' },
    { value: 'yesterday' as const, labelEn: 'Yesterday', labelAr: 'أمس' },
    { value: 'last7days' as const, labelEn: 'Last 7 Days', labelAr: 'آخر 7 أيام' },
    { value: 'last30days' as const, labelEn: 'Last 30 Days', labelAr: 'آخر 30 يوم' },
    { value: 'custom' as const, labelEn: 'Custom', labelAr: 'مخصص' },
  ];

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'الإيرادات اليومية' : 'Daily Cash Income'}
        description={
          user?.role === 'staff'
            ? (locale === 'ar'
                ? 'عرض سجلات الإيرادات التي قمت بتسجيلها'
                : 'View your submitted income records')
            : (locale === 'ar'
                ? 'عرض وإدارة الإيرادات اليومية لجميع المرافق'
                : 'View and manage daily cash income for all facilities')
        }
        icon={<DollarSign className="w-7 h-7 text-white" />}
      >
        {/* Submit Income Button */}
        <div className="flex justify-end mb-6">
          <Link href={`/${locale}/admin/cash-income/submit`}>
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all">
              <Plus className="w-5 h-5" />
              {locale === 'ar' ? 'تسجيل إيرادات' : 'Submit Income'}
            </button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AdminStatCard
            title={
              user?.role === 'staff'
                ? (locale === 'ar' ? 'إيراداتي اليوم (دولار)' : 'My Today (USD)')
                : (locale === 'ar' ? 'اليوم (دولار)' : 'Today (USD)')
            }
            value={`$${dashboard?.today.totalUsd.toLocaleString() || 0}`}
            icon={DollarSign}
            gradient="blue"
            delay={0.1}
            trend={comparison || undefined}
          />
          <AdminStatCard
            title={
              user?.role === 'staff'
                ? (locale === 'ar' ? 'إيراداتي اليوم (ل.س)' : 'My Today (SYP)')
                : (locale === 'ar' ? 'اليوم (ل.س)' : 'Today (SYP)')
            }
            value={`${dashboard?.today.totalSyp.toLocaleString() || 0} ل.س`}
            icon={DollarSign}
            gradient="green"
            delay={0.2}
          />
          <AdminStatCard
            title={
              user?.role === 'staff'
                ? (locale === 'ar' ? 'إيراداتي آخر 7 أيام' : 'My Last 7 Days')
                : (locale === 'ar' ? 'آخر 7 أيام' : 'Last 7 Days')
            }
            value={`$${dashboard?.last7Days.totalUsd.toLocaleString() || 0}`}
            icon={TrendingUp}
            gradient="purple"
            delay={0.3}
          />
          <AdminStatCard
            title={
              user?.role === 'staff'
                ? (locale === 'ar' ? 'إيراداتي آخر 30 يوم' : 'My Last 30 Days')
                : (locale === 'ar' ? 'آخر 30 يوم' : 'Last 30 Days')
            }
            value={`$${dashboard?.last30Days.totalUsd.toLocaleString() || 0}`}
            icon={Calendar}
            gradient="orange"
            delay={0.4}
          />
        </div>

        {/* Filters */}
        <AdminCard delay={0.5} className="mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-sage-400" />
                <span className="text-cream-50 font-semibold">
                  {locale === 'ar' ? 'فترة العرض:' : 'Date Range:'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportDetailed}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all"
                >
                  <Download className="w-4 h-4" />
                  {locale === 'ar' ? 'تصدير مفصل' : 'Export Detailed'}
                </button>
                <button
                  onClick={handleExportSummary}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/20 transition-all"
                >
                  <Download className="w-4 h-4" />
                  {locale === 'ar' ? 'تصدير ملخص' : 'Export Summary'}
                </button>
              </div>
            </div>

            {/* Date Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {dateFilterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDateFilter(option.value)}
                  className={cn(
                    'px-4 py-2 rounded-full font-semibold transition-all',
                    dateFilter === option.value
                      ? 'bg-gradient-to-r from-sage-600 to-sage-500 text-white shadow-lg shadow-sage-500/50'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                  )}
                >
                  {locale === 'ar' ? option.labelAr : option.labelEn}
                </button>
              ))}
            </div>

            {/* Custom Date Inputs */}
            {dateFilter === 'custom' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-cream-200/10">
                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'من تاريخ' : 'Start Date'}
                  </label>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'إلى تاريخ' : 'End Date'}
                  </label>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-forest-800/50 border border-cream-200/20 text-cream-50 focus:border-sage-500/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}
          </div>
        </AdminCard>

        {/* Summary Card */}
        {summary && (
          <AdminCard delay={0.6} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-cream-50">
                {locale === 'ar' ? 'الملخص' : 'Summary'}
              </h2>
              <Calendar className="w-6 h-6 text-sage-400" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30">
                <p className="text-blue-300 text-sm font-semibold mb-2 uppercase">
                  {locale === 'ar' ? 'المجموع (دولار)' : 'Total (USD)'}
                </p>
                <p className="text-4xl font-bold text-cream-50 font-display">
                  ${summary.totalUsd.toLocaleString()}
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30">
                <p className="text-green-300 text-sm font-semibold mb-2 uppercase">
                  {locale === 'ar' ? 'المجموع (ل.س)' : 'Total (SYP)'}
                </p>
                <p className="text-4xl font-bold text-cream-50 font-display">
                  {summary.totalSyp.toLocaleString()} ل.س
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30">
                <p className="text-purple-300 text-sm font-semibold mb-2 uppercase">
                  {locale === 'ar' ? 'عدد السجلات' : 'Records'}
                </p>
                <p className="text-4xl font-bold text-cream-50 font-display">
                  {summary.count}
                </p>
              </div>
            </div>
          </AdminCard>
        )}

        {/* Income by Facility */}
        <AdminCard delay={0.7}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-cream-50">
                {user?.role === 'staff'
                  ? (locale === 'ar' ? 'إيراداتي حسب المرفق' : 'My Income by Facility')
                  : (locale === 'ar' ? 'الإيرادات حسب المرفق' : 'Income by Facility')
                }
              </h2>
              {user?.role === 'staff' && (
                <p className="text-sm text-cream-300 mt-1">
                  {locale === 'ar' ? 'السجلات التي قمت بتسجيلها فقط' : 'Only showing your submitted records'}
                </p>
              )}
            </div>
            <Building2 className="w-6 h-6 text-sage-400" />
          </div>

          {facilityLoading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-cream-200/20 border-t-sage-400 rounded-full animate-spin mb-4" />
              <p className="text-cream-200">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
            </div>
          ) : !byFacility || byFacility.length === 0 ? (
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 text-cream-400 mx-auto mb-4" />
              <p className="text-cream-200">
                {locale === 'ar' ? 'لا توجد بيانات لهذه الفترة' : 'No data for this period'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {byFacility.map((facility, index) => (
                <motion.div
                  key={facility._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 rounded-2xl bg-forest-700/50 border border-cream-200/10 hover:border-sage-400/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-cream-50 mb-1">
                        {locale === 'ar' ? facility.facilityName.ar : facility.facilityName.en}
                      </h3>
                      <p className="text-cream-300 text-sm capitalize">{facility.facilityType}</p>
                      <p className="text-cream-400 text-sm mt-1">
                        {facility.count} {locale === 'ar' ? 'سجل' : 'records'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-cream-50 font-display mb-1">
                        ${facility.totalUsd.toLocaleString()}
                      </p>
                      <p className="text-sage-300 font-semibold">
                        {facility.totalSyp.toLocaleString()} ل.س
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AdminCard>
      </AdminPageWrapper>
    </AdminLayout>
  );
}
