'use client';

import { useState, useMemo, use } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  MessageSquare,
  Mail,
  UtensilsCrossed,
  Building2,
  DollarSign,
  Activity,
  Download,
  Filter,
  ArrowUp,
  ArrowDown,
  Minus,
} from 'lucide-react';
import {
  useEvents,
  useFacilities,
  useUsers,
  useInquiries,
  useSubscriptions,
  useMenuItems,
} from '@/hooks';
import { Button } from '@/components/ui/Button';
import { format, subDays, subMonths, isAfter, isBefore, startOfDay, endOfDay } from 'date-fns';
import { toast } from 'sonner';
import { AdminLayout, AdminPageWrapper, AdminStatCard, AdminCard } from '@/components/admin';

type DateRange = '7days' | '30days' | '3months' | '6months' | '1year' | 'all';

export default function ReportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const [dateRange, setDateRange] = useState<DateRange>('30days');

  // Fetch all data
  const { data: events = [] } = useEvents();
  const { data: facilities = [] } = useFacilities();
  const { data: users = [] } = useUsers();
  const { data: inquiries = [] } = useInquiries();
  const { data: subscriptions = [] } = useSubscriptions();
  const { data: menuItems = [] } = useMenuItems();

  // Calculate date filter
  const getDateFilter = () => {
    const now = new Date();
    switch (dateRange) {
      case '7days':
        return subDays(now, 7);
      case '30days':
        return subDays(now, 30);
      case '3months':
        return subMonths(now, 3);
      case '6months':
        return subMonths(now, 6);
      case '1year':
        return subMonths(now, 12);
      default:
        return new Date(0); // All time
    }
  };

  const filterDate = getDateFilter();

  // Analytics calculations
  const analytics = useMemo(() => {
    // Filter data by date range
    const filteredEvents = events.filter((e) =>
      isAfter(new Date(e.createdAt), filterDate)
    );
    const filteredUsers = users.filter((u) =>
      isAfter(new Date(u.createdAt), filterDate)
    );
    const filteredInquiries = inquiries.filter((i) =>
      isAfter(new Date(i.createdAt), filterDate)
    );
    const filteredSubscriptions = subscriptions.filter((s) =>
      isAfter(new Date(s.createdAt), filterDate)
    );

    // Total counts
    const totalEvents = events.length;
    const totalFacilities = facilities.length;
    const totalUsers = users.length;
    const totalInquiries = inquiries.length;
    const totalSubscriptions = subscriptions.length;
    const totalMenuItems = menuItems.length;

    // Active counts
    const activeEvents = events.filter((e) => e.isActive).length;
    const activeFacilities = facilities.filter((f) => f.isActive).length;
    const activeUsers = users.filter((u) => u.isActive).length;
    const activeSubscriptions = subscriptions.filter((s) => s.isActive).length;

    // Period-specific
    const newEvents = filteredEvents.length;
    const newUsers = filteredUsers.length;
    const newInquiries = filteredInquiries.length;
    const newSubscriptions = filteredSubscriptions.length;

    // Event analytics
    const upcomingEvents = events.filter(
      (e) => isAfter(new Date(e.startDate), new Date()) && e.isActive
    ).length;
    const pastEvents = events.filter(
      (e) => isBefore(new Date(e.endDate), new Date())
    ).length;

    // Inquiry analytics
    const unreadInquiries = inquiries.filter((i) => !i.isRead).length;
    const readInquiries = inquiries.filter((i) => i.isRead).length;

    // User analytics
    const adminUsers = users.filter((u) => u.role === 'admin').length;
    const staffUsers = users.filter((u) => u.role === 'staff').length;

    // Facility type breakdown
    const facilityTypes = facilities.reduce((acc, f) => {
      acc[f.type] = (acc[f.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Event category breakdown (by status instead, since Event doesn't have category)
    const eventCategories = events.reduce((acc, e) => {
      acc[e.status] = (acc[e.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Growth calculations (comparing to previous period)
    const previousFilterDate =
      dateRange === '7days'
        ? subDays(filterDate, 7)
        : dateRange === '30days'
        ? subDays(filterDate, 30)
        : subMonths(filterDate, 3);

    const previousUsers = users.filter(
      (u) =>
        isAfter(new Date(u.createdAt), previousFilterDate) &&
        isBefore(new Date(u.createdAt), filterDate)
    ).length;

    const previousInquiries = inquiries.filter(
      (i) =>
        isAfter(new Date(i.createdAt), previousFilterDate) &&
        isBefore(new Date(i.createdAt), filterDate)
    ).length;

    const previousSubscriptions = subscriptions.filter(
      (s) =>
        isAfter(new Date(s.createdAt), previousFilterDate) &&
        isBefore(new Date(s.createdAt), filterDate)
    ).length;

    const userGrowth =
      previousUsers > 0 ? ((newUsers - previousUsers) / previousUsers) * 100 : 0;
    const inquiryGrowth =
      previousInquiries > 0
        ? ((newInquiries - previousInquiries) / previousInquiries) * 100
        : 0;
    const subscriptionGrowth =
      previousSubscriptions > 0
        ? ((newSubscriptions - previousSubscriptions) / previousSubscriptions) * 100
        : 0;

    return {
      totalEvents,
      totalFacilities,
      totalUsers,
      totalInquiries,
      totalSubscriptions,
      totalMenuItems,
      activeEvents,
      activeFacilities,
      activeUsers,
      activeSubscriptions,
      newEvents,
      newUsers,
      newInquiries,
      newSubscriptions,
      upcomingEvents,
      pastEvents,
      unreadInquiries,
      readInquiries,
      adminUsers,
      staffUsers,
      facilityTypes,
      eventCategories,
      userGrowth,
      inquiryGrowth,
      subscriptionGrowth,
    };
  }, [events, facilities, users, inquiries, subscriptions, menuItems, dateRange, filterDate]);

  // Export report as JSON
  const handleExport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      dateRange,
      period: {
        start: filterDate.toISOString(),
        end: new Date().toISOString(),
      },
      analytics,
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: 'application/json',
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `afc-report-${format(new Date(), 'yyyy-MM-dd')}.json`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success(locale === 'ar' ? 'تم تصدير التقرير بنجاح' : 'Report exported successfully');
  };

  // Growth indicator component
  const GrowthIndicator = ({ value }: { value: number }) => {
    if (value > 0) {
      return (
        <span className="inline-flex items-center gap-1 text-green-400 text-sm font-semibold">
          <ArrowUp className="w-4 h-4" />
          {value.toFixed(1)}%
        </span>
      );
    } else if (value < 0) {
      return (
        <span className="inline-flex items-center gap-1 text-red-400 text-sm font-semibold">
          <ArrowDown className="w-4 h-4" />
          {Math.abs(value).toFixed(1)}%
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-cream-400 text-sm font-semibold">
        <Minus className="w-4 h-4" />
        0%
      </span>
    );
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'التقارير والإحصائيات' : 'Reports & Analytics'}
        description={locale === 'ar' ? 'نظرة شاملة على أداء النادي' : 'View comprehensive analytics and reports'}
        icon={<BarChart3 className="w-7 h-7 text-white" />}
      >
      {/* Date Range Filter */}
      <AdminCard delay={0.1} className="mb-8">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-sage-400" />
            <span className="text-cream-50 font-semibold">
              {locale === 'ar' ? 'الفترة الزمنية:' : 'Time Period:'}
            </span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { value: '7days' as const, labelEn: 'Last 7 Days', labelAr: 'آخر 7 أيام' },
              { value: '30days' as const, labelEn: 'Last 30 Days', labelAr: 'آخر 30 يوم' },
              { value: '3months' as const, labelEn: '3 Months', labelAr: '3 أشهر' },
              { value: '6months' as const, labelEn: '6 Months', labelAr: '6 أشهر' },
              { value: '1year' as const, labelEn: '1 Year', labelAr: 'سنة' },
              { value: 'all' as const, labelEn: 'All Time', labelAr: 'كل الوقت' },
            ].map((range) => (
              <button
                key={range.value}
                onClick={() => setDateRange(range.value)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                  dateRange === range.value
                    ? 'bg-gradient-to-r from-sage-500 to-sage-600 text-white shadow-lg shadow-sage-500/30'
                    : 'bg-forest-700/50 text-cream-200 hover:bg-forest-700'
                }`}
              >
                {locale === 'ar' ? range.labelAr : range.labelEn}
              </button>
            ))}
          </div>
          <Button onClick={handleExport} variant="secondary" className="bg-gradient-to-r from-sage-500 to-sage-600 text-white hover:from-sage-600 hover:to-sage-700">
            <Download className="w-5 h-5" />
            {locale === 'ar' ? 'تصدير التقرير' : 'Export Report'}
          </Button>
        </div>
      </AdminCard>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي الفعاليات' : 'Total Events'}
          value={analytics.totalEvents}
          icon={Calendar}
          delay={0.2}
          gradient="blue"
        />
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي المرافق' : 'Total Facilities'}
          value={analytics.totalFacilities}
          icon={Building2}
          delay={0.3}
          gradient="green"
        />
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي المستخدمين' : 'Total Users'}
          value={analytics.totalUsers}
          icon={Users}
          delay={0.4}
          gradient="purple"
        />
        <AdminStatCard
          title={locale === 'ar' ? 'أصناف القائمة' : 'Menu Items'}
          value={analytics.totalMenuItems}
          icon={UtensilsCrossed}
          delay={0.5}
          gradient="orange"
        />
      </div>

      {/* Growth Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <AdminCard delay={0.6}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-cream-200 text-sm font-semibold mb-1">
                {locale === 'ar' ? 'مستخدمون جدد' : 'New Users'}
              </p>
              <p className="text-3xl font-bold text-cream-50">{analytics.newUsers}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-cream-200/20">
            <span className="text-sm text-cream-200">
              {locale === 'ar' ? 'النمو' : 'Growth'}
            </span>
            <GrowthIndicator value={analytics.userGrowth} />
          </div>
        </AdminCard>

        <AdminCard delay={0.7}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-cream-200 text-sm font-semibold mb-1">
                {locale === 'ar' ? 'استفسارات جديدة' : 'New Inquiries'}
              </p>
              <p className="text-3xl font-bold text-cream-50">{analytics.newInquiries}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-cream-200/20">
            <span className="text-sm text-cream-200">
              {locale === 'ar' ? 'النمو' : 'Growth'}
            </span>
            <GrowthIndicator value={analytics.inquiryGrowth} />
          </div>
        </AdminCard>

        <AdminCard delay={0.8}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-cream-200 text-sm font-semibold mb-1">
                {locale === 'ar' ? 'اشتراكات جديدة' : 'New Subscriptions'}
              </p>
              <p className="text-3xl font-bold text-cream-50">{analytics.newSubscriptions}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-cream-200/20">
            <span className="text-sm text-cream-200">
              {locale === 'ar' ? 'النمو' : 'Growth'}
            </span>
            <GrowthIndicator value={analytics.subscriptionGrowth} />
          </div>
        </AdminCard>
      </div>

      {/* Detailed Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Facility Types */}
        <AdminCard delay={0.9}>
          <h3 className="font-display text-xl font-bold text-cream-50 mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-sage-400" />
            {locale === 'ar' ? 'المرافق حسب النوع' : 'Facilities by Type'}
          </h3>
          <div className="space-y-3">
            {Object.entries(analytics.facilityTypes).map(([type, count]) => {
              const percentage = (count / analytics.totalFacilities) * 100;
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-cream-200 font-medium capitalize">{type}</span>
                    <span className="text-cream-50 font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-forest-700/30 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-sage-500 to-sage-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </AdminCard>

        {/* Event Categories */}
        <AdminCard delay={1.0}>
          <h3 className="font-display text-xl font-bold text-cream-50 mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-sage-400" />
            {locale === 'ar' ? 'الفعاليات حسب الفئة' : 'Events by Category'}
          </h3>
          <div className="space-y-3">
            {Object.entries(analytics.eventCategories).map(([category, count]) => {
              const percentage = (count / analytics.totalEvents) * 100;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-cream-200 font-medium capitalize">{category}</span>
                    <span className="text-cream-50 font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-forest-700/30 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </AdminCard>

        {/* Inquiry Status */}
        <AdminCard delay={1.1}>
          <h3 className="font-display text-xl font-bold text-cream-50 mb-6 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-sage-400" />
            {locale === 'ar' ? 'حالة الاستفسارات' : 'Inquiry Status'}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-orange-400" />
                </div>
                <span className="font-semibold text-cream-50">
                  {locale === 'ar' ? 'غير مقروءة' : 'Unread'}
                </span>
              </div>
              <span className="text-2xl font-bold text-orange-400">{analytics.unreadInquiries}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                </div>
                <span className="font-semibold text-cream-50">
                  {locale === 'ar' ? 'مقروءة' : 'Read'}
                </span>
              </div>
              <span className="text-2xl font-bold text-green-400">{analytics.readInquiries}</span>
            </div>
          </div>
        </AdminCard>

        {/* Subscription Status */}
        <AdminCard delay={1.2}>
          <h3 className="font-display text-xl font-bold text-cream-50 mb-6 flex items-center gap-2">
            <Mail className="w-6 h-6 text-sage-400" />
            {locale === 'ar' ? 'حالة الاشتراكات' : 'Subscription Status'}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <span className="font-semibold text-cream-50">
                  {locale === 'ar' ? 'نشطة' : 'Active'}
                </span>
              </div>
              <span className="text-2xl font-bold text-green-400">
                {analytics.activeSubscriptions}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-cream-200/10 rounded-2xl border border-cream-200/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cream-200/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cream-300" />
                </div>
                <span className="font-semibold text-cream-50">
                  {locale === 'ar' ? 'غير نشطة' : 'Inactive'}
                </span>
              </div>
              <span className="text-2xl font-bold text-cream-300">
                {analytics.totalSubscriptions - analytics.activeSubscriptions}
              </span>
            </div>
          </div>
        </AdminCard>
      </div>

      {/* Summary Card */}
      <AdminCard delay={1.3} className="mt-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-sage-500/20 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-sage-400" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-cream-50">
              {locale === 'ar' ? 'ملخص الأداء' : 'Performance Summary'}
            </h3>
            <p className="text-cream-200">
              {locale === 'ar'
                ? `تقرير شامل للفترة المحددة`
                : `Comprehensive report for selected period`}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-forest-700/30 rounded-2xl">
            <p className="text-3xl font-bold mb-1 text-cream-50">{analytics.activeEvents}</p>
            <p className="text-cream-200 text-sm">
              {locale === 'ar' ? 'فعاليات نشطة' : 'Active Events'}
            </p>
          </div>
          <div className="text-center p-4 bg-forest-700/30 rounded-2xl">
            <p className="text-3xl font-bold mb-1 text-cream-50">{analytics.activeFacilities}</p>
            <p className="text-cream-200 text-sm">
              {locale === 'ar' ? 'مرافق نشطة' : 'Active Facilities'}
            </p>
          </div>
          <div className="text-center p-4 bg-forest-700/30 rounded-2xl">
            <p className="text-3xl font-bold mb-1 text-cream-50">{analytics.activeUsers}</p>
            <p className="text-cream-200 text-sm">
              {locale === 'ar' ? 'مستخدمون نشطون' : 'Active Users'}
            </p>
          </div>
          <div className="text-center p-4 bg-forest-700/30 rounded-2xl">
            <p className="text-3xl font-bold mb-1 text-cream-50">{analytics.unreadInquiries}</p>
            <p className="text-cream-200 text-sm">
              {locale === 'ar' ? 'استفسارات معلقة' : 'Pending Inquiries'}
            </p>
          </div>
        </div>
      </AdminCard>
      </AdminPageWrapper>
    </AdminLayout>
  );
}
