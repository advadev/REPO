'use client';

import { useMemo } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useLocale } from 'next-intl';
import { AdminPageWrapper } from '@/components/admin/AdminPageWrapper';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { AdminCard } from '@/components/admin/AdminCard';
import {
  LayoutDashboard,
  Building2,
  Calendar,
  UtensilsCrossed,
  Users,
  MessageSquare,
  Mail,
  Settings,
  BarChart3,
  Plus,
  ArrowRight,
  TrendingUp,
  Activity,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFacilities } from '@/hooks/useFacilities';
import { useEvents } from '@/hooks/useEvents';
import { useUsers } from '@/hooks/useUsers';
import { useMenuItems } from '@/hooks/useMenu';
import { useInquiries } from '@/hooks/useInquiries';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { isAfter, subDays, subMonths } from 'date-fns';

function AdminContent() {
  const locale = useLocale();
  const router = useRouter();

  // Fetch all data
  const { data: facilities = [] } = useFacilities();
  const { data: events = [] } = useEvents();
  const { data: users = [] } = useUsers();
  const { data: menuItems = [] } = useMenuItems();
  const { data: inquiries = [] } = useInquiries();
  const { data: subscriptions = [] } = useSubscriptions();

  // Calculate stats with trends
  const stats = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = subDays(now, 30);
    const sixtyDaysAgo = subDays(now, 60);

    // Events stats
    const totalEvents = events.length;
    const recentEvents = events.filter((e) => isAfter(new Date(e.createdAt), thirtyDaysAgo)).length;
    const previousEvents = events.filter(
      (e) =>
        isAfter(new Date(e.createdAt), sixtyDaysAgo) &&
        !isAfter(new Date(e.createdAt), thirtyDaysAgo)
    ).length;
    const eventsTrend = previousEvents > 0 ? ((recentEvents - previousEvents) / previousEvents) * 100 : 0;

    // Facilities stats
    const totalFacilities = facilities.length;

    // Users stats
    const totalUsers = users.length;
    const recentUsers = users.filter((u) => isAfter(new Date(u.createdAt || now), thirtyDaysAgo)).length;
    const previousUsers = users.filter(
      (u) =>
        isAfter(new Date(u.createdAt || now), sixtyDaysAgo) &&
        !isAfter(new Date(u.createdAt || now), thirtyDaysAgo)
    ).length;
    const usersTrend = previousUsers > 0 ? ((recentUsers - previousUsers) / previousUsers) * 100 : 0;

    // Menu Items stats
    const totalMenuItems = menuItems.length;

    // Inquiries stats
    const totalInquiries = inquiries.length;
    const recentInquiries = inquiries.filter((i) => isAfter(new Date(i.createdAt), thirtyDaysAgo)).length;
    const previousInquiries = inquiries.filter(
      (i) =>
        isAfter(new Date(i.createdAt), sixtyDaysAgo) &&
        !isAfter(new Date(i.createdAt), thirtyDaysAgo)
    ).length;
    const inquiriesTrend = previousInquiries > 0 ? ((recentInquiries - previousInquiries) / previousInquiries) * 100 : 0;

    // Subscriptions stats
    const totalSubscriptions = subscriptions.length;
    const activeSubscriptions = subscriptions.filter((s) => s.status === 'active').length;
    const recentSubscriptions = subscriptions.filter((s) => isAfter(new Date(s.createdAt), thirtyDaysAgo)).length;
    const previousSubscriptions = subscriptions.filter(
      (s) =>
        isAfter(new Date(s.createdAt), sixtyDaysAgo) &&
        !isAfter(new Date(s.createdAt), thirtyDaysAgo)
    ).length;
    const subscriptionsTrend = previousSubscriptions > 0
      ? ((recentSubscriptions - previousSubscriptions) / previousSubscriptions) * 100
      : 0;

    // Calculate monthly activity (total new items this month)
    const monthlyActivity = recentEvents + recentUsers + recentInquiries + recentSubscriptions;

    // Calculate overall growth rate
    const totalRecent = recentEvents + recentUsers + recentInquiries + recentSubscriptions;
    const totalPrevious = previousEvents + previousUsers + previousInquiries + previousSubscriptions;
    const overallGrowth = totalPrevious > 0 ? ((totalRecent - totalPrevious) / totalPrevious) * 100 : 0;

    return {
      totalEvents,
      eventsTrend,
      totalFacilities,
      totalUsers,
      usersTrend,
      totalMenuItems,
      totalInquiries,
      inquiriesTrend,
      totalSubscriptions,
      subscriptionsTrend,
      monthlyActivity,
      overallGrowth,
    };
  }, [events, facilities, users, menuItems, inquiries, subscriptions]);

  const quickActions = [
    {
      icon: Building2,
      title: locale === 'ar' ? 'إضافة مرفق جديد' : 'Add New Facility',
      href: `/${locale}/admin/facilities/new`,
    },
    {
      icon: Calendar,
      title: locale === 'ar' ? 'إنشاء فعالية' : 'Create Event',
      href: `/${locale}/admin/events/new`,
    },
    {
      icon: UtensilsCrossed,
      title: locale === 'ar' ? 'تحديث القائمة' : 'Update Menu',
      href: `/${locale}/admin/menus`,
    },
    {
      icon: Users,
      title: locale === 'ar' ? 'إضافة مستخدم' : 'Add User',
      href: `/${locale}/admin/users/new`,
    },
  ];

  const quickLinks = [
    {
      icon: Building2,
      title: locale === 'ar' ? 'المرافق' : 'Facilities',
      href: `/${locale}/admin/facilities`,
    },
    {
      icon: Calendar,
      title: locale === 'ar' ? 'الفعاليات' : 'Events',
      href: `/${locale}/admin/events`,
    },
    {
      icon: UtensilsCrossed,
      title: locale === 'ar' ? 'القوائم' : 'Menus',
      href: `/${locale}/admin/menus`,
    },
    {
      icon: Users,
      title: locale === 'ar' ? 'المستخدمين' : 'Users',
      href: `/${locale}/admin/users`,
    },
    {
      icon: MessageSquare,
      title: locale === 'ar' ? 'الاستفسارات' : 'Inquiries',
      href: `/${locale}/admin/inquiries`,
    },
    {
      icon: Mail,
      title: locale === 'ar' ? 'الاشتراكات' : 'Subscriptions',
      href: `/${locale}/admin/subscriptions`,
    },
    {
      icon: BarChart3,
      title: locale === 'ar' ? 'التقارير' : 'Reports',
      href: `/${locale}/admin/reports`,
    },
    {
      icon: Settings,
      title: locale === 'ar' ? 'الإعدادات' : 'Settings',
      href: `/${locale}/admin/settings`,
    },
  ];

  return (
    <AdminPageWrapper
      title={locale === 'ar' ? 'لوحة التحكم' : 'Admin Dashboard'}
      description={
        locale === 'ar'
          ? 'مرحباً في لوحة التحكم الخاصة بنادي العائلة الأمريكية'
          : 'Welcome to the American Family Club admin panel'
      }
      icon={<LayoutDashboard className="w-7 h-7 text-white" />}
    >
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي الفعاليات' : 'Total Events'}
          value={stats.totalEvents}
          icon={Calendar}
          gradient="blue"
          delay={0}
          trend={
            stats.eventsTrend !== 0
              ? { value: Math.abs(Math.round(stats.eventsTrend)), isPositive: stats.eventsTrend > 0 }
              : undefined
          }
        />
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي المرافق' : 'Total Facilities'}
          value={stats.totalFacilities}
          icon={Building2}
          gradient="green"
          delay={0.1}
        />
        <AdminStatCard
          title={locale === 'ar' ? 'إجمالي المستخدمين' : 'Total Users'}
          value={stats.totalUsers}
          icon={Users}
          gradient="purple"
          delay={0.2}
          trend={
            stats.usersTrend !== 0
              ? { value: Math.abs(Math.round(stats.usersTrend)), isPositive: stats.usersTrend > 0 }
              : undefined
          }
        />
        <AdminStatCard
          title={locale === 'ar' ? 'عناصر القائمة' : 'Menu Items'}
          value={stats.totalMenuItems}
          icon={UtensilsCrossed}
          gradient="orange"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AdminStatCard
          title={locale === 'ar' ? 'الاستفسارات' : 'Inquiries'}
          value={stats.totalInquiries}
          icon={MessageSquare}
          gradient="sage"
          delay={0.4}
          trend={
            stats.inquiriesTrend !== 0
              ? { value: Math.abs(Math.round(stats.inquiriesTrend)), isPositive: stats.inquiriesTrend > 0 }
              : undefined
          }
        />
        <AdminStatCard
          title={locale === 'ar' ? 'الاشتراكات' : 'Subscriptions'}
          value={stats.totalSubscriptions}
          icon={Mail}
          gradient="blue"
          delay={0.5}
          trend={
            stats.subscriptionsTrend !== 0
              ? { value: Math.abs(Math.round(stats.subscriptionsTrend)), isPositive: stats.subscriptionsTrend > 0 }
              : undefined
          }
        />
        <AdminStatCard
          title={locale === 'ar' ? 'النشاط الشهري' : 'Monthly Activity'}
          value={stats.monthlyActivity}
          icon={Activity}
          gradient="green"
          delay={0.6}
        />
        <AdminStatCard
          title={locale === 'ar' ? 'معدل النمو' : 'Growth Rate'}
          value={`${Math.round(stats.overallGrowth)}%`}
          icon={TrendingUp}
          gradient="purple"
          delay={0.7}
          trend={
            stats.overallGrowth !== 0
              ? { value: Math.abs(Math.round(stats.overallGrowth)), isPositive: stats.overallGrowth > 0 }
              : undefined
          }
        />
      </div>

      {/* Quick Actions */}
      <AdminCard delay={0.8} className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-cream-50">
            {locale === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
          </h2>
          <Plus className="w-6 h-6 text-sage-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                href={action.href}
                className="group p-4 rounded-2xl bg-gradient-to-br from-sage-500/20 to-sage-600/20 hover:from-sage-500/30 hover:to-sage-600/30 border border-sage-400/30 hover:border-sage-400/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sage-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-sage-300" />
                  </div>
                  <span className="text-cream-100 font-medium text-sm group-hover:text-cream-50 transition-colors">
                    {action.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </AdminCard>

      {/* Navigation Sections */}
      <AdminCard delay={0.9}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-cream-50">
            {locale === 'ar' ? 'أقسام الإدارة' : 'Admin Sections'}
          </h2>
          <BarChart3 className="w-6 h-6 text-sage-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <Link
                key={index}
                href={link.href}
                className="group flex items-center justify-between p-4 rounded-2xl bg-forest-700/50 hover:bg-forest-700/70 border border-cream-200/10 hover:border-sage-400/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sage-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sage-400" />
                  </div>
                  <span className="text-cream-200 font-medium group-hover:text-cream-50 transition-colors">
                    {link.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-sage-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            );
          })}
        </div>
      </AdminCard>
    </AdminPageWrapper>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminContent />
    </ProtectedRoute>
  );
}
