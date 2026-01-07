'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useAuth } from '@/lib/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Building2,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Loader2,
  UtensilsCrossed,
  Target,
  Award,
  Activity,
  BarChart3,
  Edit,
} from 'lucide-react';
import Link from 'next/link';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';
import { useCashIncomeByRange, useCashIncomeDashboard, useFacilities } from '@/hooks';
import { format, startOfDay, endOfDay, subDays, startOfWeek, startOfMonth, isToday, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Facility } from '@/types';

function StaffDashboardContent() {
  const locale = useLocale();
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Fetch all facilities to show details
  const { data: allFacilities = [] } = useFacilities();
  const { data: dashboardStats } = useCashIncomeDashboard();

  // Get user's assigned facilities
  const assignedFacilities = useMemo(() => {
    if (!user?.assignedFacilities) return [];
    return allFacilities.filter((facility) =>
      user.assignedFacilities?.some((af) =>
        typeof af === 'string' ? af === facility._id : af._id === facility._id
      )
    );
  }, [user, allFacilities]);

  // Date ranges
  const dateRanges = useMemo(() => {
    const now = new Date();
    return {
      today: {
        start: format(startOfDay(now), 'yyyy-MM-dd'),
        end: format(endOfDay(now), 'yyyy-MM-dd'),
      },
      yesterday: {
        start: format(startOfDay(subDays(now, 1)), 'yyyy-MM-dd'),
        end: format(endOfDay(subDays(now, 1)), 'yyyy-MM-dd'),
      },
      week: {
        start: format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
        end: format(endOfDay(now), 'yyyy-MM-dd'),
      },
      month: {
        start: format(startOfMonth(now), 'yyyy-MM-dd'),
        end: format(endOfDay(now), 'yyyy-MM-dd'),
      },
      last7Days: {
        start: format(startOfDay(subDays(now, 7)), 'yyyy-MM-dd'),
        end: format(endOfDay(now), 'yyyy-MM-dd'),
      },
    };
  }, []);

  // Fetch cash income data for different periods
  const { data: todayData = [] } = useCashIncomeByRange(dateRanges.today.start, dateRanges.today.end);
  const { data: yesterdayData = [] } = useCashIncomeByRange(dateRanges.yesterday.start, dateRanges.yesterday.end);
  const { data: weekData = [] } = useCashIncomeByRange(dateRanges.week.start, dateRanges.week.end);
  const { data: monthData = [] } = useCashIncomeByRange(dateRanges.month.start, dateRanges.month.end);
  const { data: last7DaysData = [] } = useCashIncomeByRange(dateRanges.last7Days.start, dateRanges.last7Days.end);

  // Calculate comprehensive stats
  const stats = useMemo(() => {
    const todayTotal = todayData.reduce((sum, record) => sum + record.amount.usd, 0);
    const yesterdayTotal = yesterdayData.reduce((sum, record) => sum + record.amount.usd, 0);
    const todayVerified = todayData.filter(r => r.isVerified).length;
    const todayPending = todayData.length - todayVerified;

    const weekTotal = weekData.reduce((sum, record) => sum + record.amount.usd, 0);
    const monthTotal = monthData.reduce((sum, record) => sum + record.amount.usd, 0);
    const last7DaysTotal = last7DaysData.reduce((sum, record) => sum + record.amount.usd, 0);

    // Calculate daily average
    const dailyAverage = last7DaysData.length > 0 ? last7DaysTotal / 7 : 0;

    // Calculate growth percentage (today vs yesterday)
    const growthPercentage = yesterdayTotal > 0
      ? ((todayTotal - yesterdayTotal) / yesterdayTotal) * 100
      : todayTotal > 0 ? 100 : 0;

    // Performance by facility
    const byFacility = assignedFacilities.map(facility => {
      const facilityRecords = todayData.filter(r =>
        typeof r.facility === 'string' ? r.facility === facility._id : r.facility._id === facility._id
      );
      const total = facilityRecords.reduce((sum, r) => sum + r.amount.usd, 0);
      return {
        facility,
        total,
        count: facilityRecords.length,
      };
    });

    return {
      today: {
        total: todayTotal,
        totalSyp: todayData.reduce((sum, record) => sum + record.amount.syp, 0),
        count: todayData.length,
        verified: todayVerified,
        pending: todayPending,
      },
      yesterday: {
        total: yesterdayTotal,
      },
      week: {
        total: weekTotal,
        count: weekData.length,
      },
      month: {
        total: monthTotal,
        count: monthData.length,
      },
      growthPercentage,
      dailyAverage,
      byFacility,
    };
  }, [todayData, yesterdayData, weekData, monthData, last7DaysData, assignedFacilities]);

  // Recent activity - last 7 days grouped by date
  const recentActivity = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), i);
      const dateStr = format(startOfDay(date), 'yyyy-MM-dd');
      const records = last7DaysData.filter(r => {
        const recordDate = format(startOfDay(parseISO(r.date.toString())), 'yyyy-MM-dd');
        return recordDate === dateStr;
      });
      const total = records.reduce((sum, r) => sum + r.amount.usd, 0);

      return {
        date,
        dateStr,
        total,
        count: records.length,
        isToday: isToday(date),
      };
    });

    return days.reverse();
  }, [last7DaysData]);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Quick actions
  const quickActions = [
    {
      icon: Plus,
      title: locale === 'ar' ? 'تسجيل إيرادات' : 'Submit Income',
      description: locale === 'ar' ? 'تسجيل الإيرادات اليومية' : 'Record daily cash income',
      href: `/${locale}/admin/cash-income/submit`,
      color: 'from-sage-600 to-sage-500',
    },
    {
      icon: Building2,
      title: locale === 'ar' ? 'إدارة المرافق' : 'Manage Facilities',
      description: locale === 'ar' ? 'تعديل معلومات المرافق' : 'Edit facility details',
      href: `/${locale}/admin/my-facilities`,
      color: 'from-blue-600 to-blue-500',
    },
    {
      icon: UtensilsCrossed,
      title: locale === 'ar' ? 'إدارة القوائم' : 'Manage Menus',
      description: locale === 'ar' ? 'تحديث قوائم الطعام' : 'Update menu items',
      href: `/${locale}/admin/my-menus`,
      color: 'from-purple-600 to-purple-500',
    },
    {
      icon: Calendar,
      title: locale === 'ar' ? 'عرض السجلات' : 'View Records',
      description: locale === 'ar' ? 'عرض سجلات الإيرادات' : 'View income history',
      href: `/${locale}/admin/cash-income`,
      color: 'from-orange-600 to-orange-500',
    },
  ];

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
        description={
          locale === 'ar'
            ? `مرحباً، ${user?.firstName || 'مستخدم'}`
            : `Welcome back, ${user?.firstName || 'User'}`
        }
        icon={<LayoutDashboard className="w-7 h-7 text-white" />}
      >
        <div className="space-y-6">
          {/* Welcome Banner with Live Clock */}
          <AdminCard delay={0.1}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex-1">
                <h2 className="font-display text-3xl font-bold text-cream-50 mb-2">
                  {locale === 'ar'
                    ? `مرحباً، ${user?.firstName || 'مستخدم'}!`
                    : `Welcome back, ${user?.firstName || 'User'}!`
                  }
                </h2>
                <div className="flex items-center gap-3 text-cream-200">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">
                    {format(currentTime, locale === 'ar' ? 'EEEE، d MMMM yyyy - HH:mm' : 'EEEE, MMMM d, yyyy - HH:mm')}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-cream-300">
                    {locale === 'ar' ? 'نشط' : 'Active'}
                  </span>
                </div>
              </div>
              <Link
                href={`/${locale}/admin/cash-income/submit`}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sage-600 to-sage-500 text-white font-semibold hover:shadow-lg hover:shadow-sage-500/20 transition-all flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {locale === 'ar' ? 'تسجيل إيرادات' : 'Submit Income'}
              </Link>
            </div>
          </AdminCard>

          {/* Main Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AdminStatCard
              title={locale === 'ar' ? 'إيرادات اليوم' : "Today's Income"}
              value={`$${stats.today.total.toLocaleString()}`}
              subtitle={`${stats.today.totalSyp.toLocaleString()} ${locale === 'ar' ? 'ل.س' : 'SYP'}`}
              icon={DollarSign}
              gradient="blue"
              delay={0.1}
              trend={stats.growthPercentage !== 0 ? {
                value: Math.abs(Math.round(stats.growthPercentage)),
                isPositive: stats.growthPercentage > 0,
              } : undefined}
            />
            <AdminStatCard
              title={locale === 'ar' ? 'المتوسط اليومي' : 'Daily Average'}
              value={`$${Math.round(stats.dailyAverage).toLocaleString()}`}
              subtitle={locale === 'ar' ? 'آخر 7 أيام' : 'Last 7 days'}
              icon={Activity}
              gradient="purple"
              delay={0.2}
            />
            <AdminStatCard
              title={locale === 'ar' ? 'هذا الأسبوع' : 'This Week'}
              value={`$${stats.week.total.toLocaleString()}`}
              subtitle={`${stats.week.count} ${locale === 'ar' ? 'سجل' : 'submissions'}`}
              icon={TrendingUp}
              gradient="green"
              delay={0.3}
            />
            <AdminStatCard
              title={locale === 'ar' ? 'هذا الشهر' : 'This Month'}
              value={`$${stats.month.total.toLocaleString()}`}
              subtitle={`${stats.month.count} ${locale === 'ar' ? 'سجل' : 'submissions'}`}
              icon={Calendar}
              gradient="orange"
              delay={0.4}
            />
          </div>

          {/* Performance Indicators */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Today's Status */}
            <AdminCard delay={0.5}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream-50">
                    {locale === 'ar' ? 'حالة اليوم' : "Today's Status"}
                  </h3>
                  <p className="text-sm text-cream-300 mt-1">
                    {locale === 'ar' ? 'ملخص التسجيلات' : 'Submissions summary'}
                  </p>
                </div>
                <Target className="w-6 h-6 text-sage-400" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30">
                  <p className="text-3xl font-bold text-cream-50 font-display mb-1">
                    {stats.today.count}
                  </p>
                  <p className="text-xs text-blue-300 font-semibold uppercase">
                    {locale === 'ar' ? 'المجموع' : 'Total'}
                  </p>
                </div>
                <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-300" />
                    <p className="text-3xl font-bold text-cream-50 font-display">
                      {stats.today.verified}
                    </p>
                  </div>
                  <p className="text-xs text-green-300 font-semibold uppercase">
                    {locale === 'ar' ? 'موثق' : 'Verified'}
                  </p>
                </div>
                <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-400/30">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <AlertCircle className="w-4 h-4 text-orange-300" />
                    <p className="text-3xl font-bold text-cream-50 font-display">
                      {stats.today.pending}
                    </p>
                  </div>
                  <p className="text-xs text-orange-300 font-semibold uppercase">
                    {locale === 'ar' ? 'معلق' : 'Pending'}
                  </p>
                </div>
              </div>

              {/* Comparison with yesterday */}
              {stats.yesterday.total > 0 && (
                <div className="mt-6 p-4 rounded-2xl bg-forest-700/30 border border-cream-200/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-cream-300">
                      {locale === 'ar' ? 'مقارنة بالأمس' : 'vs Yesterday'}
                    </span>
                    <div className="flex items-center gap-2">
                      {stats.growthPercentage > 0 ? (
                        <>
                          <TrendingUp className="w-5 h-5 text-green-400" />
                          <span className="text-green-400 font-bold">
                            +{Math.round(stats.growthPercentage)}%
                          </span>
                        </>
                      ) : stats.growthPercentage < 0 ? (
                        <>
                          <TrendingDown className="w-5 h-5 text-red-400" />
                          <span className="text-red-400 font-bold">
                            {Math.round(stats.growthPercentage)}%
                          </span>
                        </>
                      ) : (
                        <span className="text-cream-400 font-bold">
                          {locale === 'ar' ? 'بدون تغيير' : 'No change'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </AdminCard>

            {/* Performance by Facility */}
            <AdminCard delay={0.6}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream-50">
                    {locale === 'ar' ? 'الأداء حسب المرفق' : 'Performance by Facility'}
                  </h3>
                  <p className="text-sm text-cream-300 mt-1">
                    {locale === 'ar' ? 'اليوم' : 'Today'}
                  </p>
                </div>
                <BarChart3 className="w-6 h-6 text-sage-400" />
              </div>

              {stats.byFacility.length === 0 ? (
                <div className="text-center py-8 text-cream-300">
                  {locale === 'ar' ? 'لا توجد بيانات' : 'No data available'}
                </div>
              ) : (
                <div className="space-y-3">
                  {stats.byFacility.map((item, index) => {
                    const maxTotal = Math.max(...stats.byFacility.map(f => f.total));
                    const percentage = maxTotal > 0 ? (item.total / maxTotal) * 100 : 0;

                    return (
                      <div key={item.facility._id} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-cream-200 font-medium">
                            {locale === 'ar' ? item.facility.name.ar : item.facility.name.en}
                          </span>
                          <span className="text-sage-300 font-bold">
                            ${item.total.toLocaleString()}
                          </span>
                        </div>
                        <div className="h-2 bg-forest-700/50 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                            className="h-full bg-gradient-to-r from-sage-600 to-sage-400 rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </AdminCard>
          </div>

          {/* Weekly Activity Chart */}
          <AdminCard delay={0.7}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-cream-50">
                  {locale === 'ar' ? 'النشاط الأسبوعي' : 'Weekly Activity'}
                </h3>
                <p className="text-sm text-cream-300 mt-1">
                  {locale === 'ar' ? 'آخر 7 أيام' : 'Last 7 days'}
                </p>
              </div>
              <Activity className="w-6 h-6 text-sage-400" />
            </div>

            <div className="grid grid-cols-7 gap-2">
              {recentActivity.map((day, index) => {
                const maxTotal = Math.max(...recentActivity.map(d => d.total));
                const height = maxTotal > 0 ? (day.total / maxTotal) * 100 : 0;
                const heightPercent = Math.max(height, 5); // Minimum 5% for visibility

                return (
                  <div key={day.dateStr} className="flex flex-col items-center gap-2">
                    <div className="w-full h-32 bg-forest-700/30 rounded-2xl overflow-hidden flex items-end p-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPercent}%` }}
                        transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                        className={cn(
                          'w-full rounded-xl',
                          day.isToday
                            ? 'bg-gradient-to-t from-sage-600 to-sage-400'
                            : 'bg-gradient-to-t from-cream-400/40 to-cream-300/40'
                        )}
                        title={`$${day.total.toLocaleString()}`}
                      />
                    </div>
                    <div className="text-center">
                      <p className={cn(
                        'text-xs font-semibold',
                        day.isToday ? 'text-sage-300' : 'text-cream-400'
                      )}>
                        {format(day.date, 'EEE')}
                      </p>
                      <p className="text-xs text-cream-500 mt-1">
                        ${day.total > 0 ? Math.round(day.total) : 0}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </AdminCard>

          {/* Quick Actions */}
          <AdminCard delay={0.8}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl font-bold text-cream-50">
                {locale === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={index}
                    href={action.href}
                    className="group p-6 rounded-2xl bg-forest-700/50 hover:bg-forest-700/70 border border-cream-200/10 hover:border-sage-400/30 transition-all duration-300"
                  >
                    <div className={cn(
                      'w-12 h-12 rounded-xl bg-gradient-to-br mb-4 flex items-center justify-center group-hover:scale-110 transition-transform',
                      action.color
                    )}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-cream-50 mb-1 group-hover:text-sage-300 transition-colors">
                      {action.title}
                    </h4>
                    <p className="text-sm text-cream-300">
                      {action.description}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-sage-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      {locale === 'ar' ? 'اذهب' : 'Go'}
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </AdminCard>

          {/* My Assigned Facilities */}
          <AdminCard delay={0.9}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-cream-50">
                  {locale === 'ar' ? 'مرافقي المخصصة' : 'My Assigned Facilities'}
                </h3>
                <p className="text-sm text-cream-300 mt-1">
                  {assignedFacilities.length} {locale === 'ar' ? 'مرفق' : 'facilities'}
                </p>
              </div>
              <Link
                href={`/${locale}/admin/my-facilities`}
                className="text-sage-400 hover:text-sage-300 text-sm font-semibold flex items-center gap-1 transition-colors"
              >
                {locale === 'ar' ? 'إدارة' : 'Manage'}
                <Edit className="w-4 h-4" />
              </Link>
            </div>

            {assignedFacilities.length === 0 ? (
              <div className="text-center py-12">
                <Building2 className="w-16 h-16 text-cream-400/50 mx-auto mb-4" />
                <p className="text-cream-200">
                  {locale === 'ar'
                    ? 'لم يتم تخصيص مرافق لك بعد'
                    : 'No facilities assigned yet'
                  }
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assignedFacilities.map((facility, index) => {
                  const facilityStats = stats.byFacility.find(f => f.facility._id === facility._id);

                  return (
                    <motion.div
                      key={facility._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="p-5 rounded-2xl bg-gradient-to-br from-sage-500/20 to-sage-600/20 border border-sage-400/30 hover:border-sage-400/50 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-xl bg-sage-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Building2 className="w-6 h-6 text-sage-300" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-700/50 text-cream-300 capitalize">
                          {facility.type}
                        </span>
                      </div>
                      <h4 className="font-semibold text-cream-50 mb-1">
                        {locale === 'ar' ? facility.name.ar : facility.name.en}
                      </h4>
                      <p className="text-sm text-cream-300 line-clamp-2 mb-3">
                        {locale === 'ar' ? facility.description.ar : facility.description.en}
                      </p>
                      {facilityStats && facilityStats.total > 0 && (
                        <div className="pt-3 border-t border-cream-200/10">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-cream-400">
                              {locale === 'ar' ? 'اليوم' : 'Today'}
                            </span>
                            <span className="text-sm font-bold text-sage-300">
                              ${facilityStats.total.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AdminCard>
        </div>
      </AdminPageWrapper>
    </AdminLayout>
  );
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const locale = useLocale();

  useEffect(() => {
    if (!loading && user) {
      // Redirect admins to /admin dashboard
      if (user.role === 'admin') {
        router.replace(`/${locale}/admin`);
      }
    } else if (!loading && !user) {
      // Not authenticated - redirect to login
      router.push(`/${locale}/login`);
    }
  }, [user, loading, router, locale]);

  // Show loading while checking auth or redirecting admins
  if (loading || !user || user.role === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-sage-400 animate-spin mx-auto mb-4" />
          <p className="text-cream-200 font-medium">
            {locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  // Show staff dashboard
  return <StaffDashboardContent />;
}
