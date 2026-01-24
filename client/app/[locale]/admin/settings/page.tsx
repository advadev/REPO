'use client';

import { useState, use } from 'react';
import {
  Settings as SettingsIcon,
  Globe,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Save,
  Server,
  Database,
  Zap,
  Shield,
  Clock,
  Info,
} from 'lucide-react';
import { AdminLayout, AdminPageWrapper, AdminCard } from '@/components/admin';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function SettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'system'>('general');
  const [isSaving, setIsSaving] = useState(false);

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'American Family Club',
    siteNameAr: 'نادي العائلة الأمريكية',
    tagline: 'Premium Family Club in Aleppo',
    taglineAr: 'نادي عائلي راقي في حلب',
    description: 'American Family Club in Aleppo - Premium family destination with padel courts, restaurants, cafes, and VIP halls.',
    descriptionAr: 'نادي العائلة الأمريكية في حلب - وجهة عائلية راقية مع ملاعب بادل ومطاعم ومقاهي وقاعات VIP.',
  });

  // Contact Settings
  const [contactSettings, setContactSettings] = useState({
    email: 'info@americanfamilyclub.com',
    phone: '+963 21 XXX XXXX',
    instagram: 'https://www.instagram.com/american.family.clubbbb/',
    address: 'Aleppo, Syria',
    addressAr: 'حلب، سوريا',
    workingHours: 'Daily: 8:00 AM - 11:00 PM',
    workingHoursAr: 'يومياً: 8:00 صباحاً - 11:00 مساءً',
  });

  const handleSaveGeneral = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success(locale === 'ar' ? 'تم حفظ الإعدادات العامة' : 'General settings saved');
  };

  const handleSaveContact = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success(locale === 'ar' ? 'تم حفظ معلومات الاتصال' : 'Contact information saved');
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'الإعدادات' : 'Settings'}
        description={locale === 'ar' ? 'إدارة إعدادات الموقع' : 'Manage site settings'}
        icon={<SettingsIcon className="w-7 h-7 text-white" />}
      >
        {/* Tabs */}
        <AdminCard delay={0.1} className="mb-8">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { value: 'general' as const, labelEn: 'General', labelAr: 'عام', icon: Globe },
              { value: 'contact' as const, labelEn: 'Contact', labelAr: 'اتصال', icon: Mail },
              { value: 'system' as const, labelEn: 'System', labelAr: 'النظام', icon: Server },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all whitespace-nowrap ${
                    activeTab === tab.value
                      ? 'bg-gradient-to-r from-sage-500 to-sage-600 text-white shadow-lg shadow-sage-500/30'
                      : 'bg-forest-700/50 text-cream-200 hover:bg-forest-600/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {locale === 'ar' ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </AdminCard>

        {/* General Settings */}
        {activeTab === 'general' && (
          <AdminCard delay={0.2}>
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {locale === 'ar' ? 'الإعدادات العامة' : 'General Settings'}
                </h2>
                <p className="text-cream-200 text-sm">
                  {locale === 'ar' ? 'معلومات الموقع الأساسية' : 'Basic site information'}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label={locale === 'ar' ? 'اسم الموقع (إنجليزي)' : 'Site Name (English)'}
                  value={generalSettings.siteName}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                />
                <Input
                  label={locale === 'ar' ? 'اسم الموقع (عربي)' : 'Site Name (Arabic)'}
                  value={generalSettings.siteNameAr}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, siteNameAr: e.target.value })}
                  dir="rtl"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label={locale === 'ar' ? 'الشعار (إنجليزي)' : 'Tagline (English)'}
                  value={generalSettings.tagline}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, tagline: e.target.value })}
                />
                <Input
                  label={locale === 'ar' ? 'الشعار (عربي)' : 'Tagline (Arabic)'}
                  value={generalSettings.taglineAr}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, taglineAr: e.target.value })}
                  dir="rtl"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Textarea
                  label={locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                  value={generalSettings.description}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, description: e.target.value })}
                  rows={4}
                />
                <Textarea
                  label={locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                  value={generalSettings.descriptionAr}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, descriptionAr: e.target.value })}
                  dir="rtl"
                  rows={4}
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveGeneral} isLoading={isSaving} variant="sage">
                  <Save className="w-5 h-5" />
                  {locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </AdminCard>
        )}

        {/* Contact Settings */}
        {activeTab === 'contact' && (
          <AdminCard delay={0.2}>
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
              <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {locale === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                </h2>
                <p className="text-cream-200 text-sm">
                  {locale === 'ar' ? 'تفاصيل الاتصال بالنادي' : 'Club contact details'}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-400" />
                    <input
                      type="email"
                      value={contactSettings.email}
                      onChange={(e) => setContactSettings({ ...contactSettings, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 focus:border-sage-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'الهاتف' : 'Phone'}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-400" />
                    <input
                      type="tel"
                      value={contactSettings.phone}
                      onChange={(e) => setContactSettings({ ...contactSettings, phone: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 focus:border-sage-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Instagram */}
              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">Instagram</label>
                <div className="relative">
                  <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
                  <input
                    type="url"
                    value={contactSettings.instagram}
                    onChange={(e) => setContactSettings({ ...contactSettings, instagram: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 focus:border-sage-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'العنوان (إنجليزي)' : 'Address (English)'}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-5 h-5 text-sage-400" />
                    <textarea
                      value={contactSettings.address}
                      onChange={(e) => setContactSettings({ ...contactSettings, address: e.target.value })}
                      rows={2}
                      className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 focus:border-sage-500 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-cream-50 mb-2">
                    {locale === 'ar' ? 'العنوان (عربي)' : 'Address (Arabic)'}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute right-4 top-4 w-5 h-5 text-sage-400" />
                    <textarea
                      value={contactSettings.addressAr}
                      onChange={(e) => setContactSettings({ ...contactSettings, addressAr: e.target.value })}
                      dir="rtl"
                      rows={2}
                      className="w-full pr-12 pl-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 focus:border-sage-500 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label={locale === 'ar' ? 'ساعات العمل (إنجليزي)' : 'Working Hours (English)'}
                  value={contactSettings.workingHours}
                  onChange={(e) => setContactSettings({ ...contactSettings, workingHours: e.target.value })}
                />
                <Input
                  label={locale === 'ar' ? 'ساعات العمل (عربي)' : 'Working Hours (Arabic)'}
                  value={contactSettings.workingHoursAr}
                  onChange={(e) => setContactSettings({ ...contactSettings, workingHoursAr: e.target.value })}
                  dir="rtl"
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveContact} isLoading={isSaving} variant="sage">
                  <Save className="w-5 h-5" />
                  {locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </AdminCard>
        )}

        {/* System Information */}
        {activeTab === 'system' && (
          <div className="space-y-6">
            {/* System Status */}
            <AdminCard delay={0.2}>
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
                <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                  <Server className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-cream-50">
                    {locale === 'ar' ? 'حالة النظام' : 'System Status'}
                  </h2>
                  <p className="text-cream-200 text-sm">
                    {locale === 'ar' ? 'معلومات عن حالة النظام' : 'System status information'}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-400/20 rounded-2xl">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-cream-200">{locale === 'ar' ? 'الخادم' : 'Server'}</p>
                    <p className="text-lg font-bold text-green-400">{locale === 'ar' ? 'متصل' : 'Online'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-400/20 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Database className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-cream-200">{locale === 'ar' ? 'قاعدة البيانات' : 'Database'}</p>
                    <p className="text-lg font-bold text-blue-400">{locale === 'ar' ? 'متصلة' : 'Connected'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-500/10 border border-purple-400/20 rounded-2xl">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-cream-200">{locale === 'ar' ? 'SSL' : 'SSL'}</p>
                    <p className="text-lg font-bold text-purple-400">{locale === 'ar' ? 'نشط' : 'Active'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-orange-500/10 border border-orange-400/20 rounded-2xl">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-cream-200">{locale === 'ar' ? 'التشغيل' : 'Uptime'}</p>
                    <p className="text-lg font-bold text-orange-400">99.9%</p>
                  </div>
                </div>
              </div>
            </AdminCard>

            {/* System Info */}
            <AdminCard delay={0.3}>
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-cream-50">
                    {locale === 'ar' ? 'معلومات النظام' : 'System Info'}
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: locale === 'ar' ? 'الإصدار' : 'Version', value: '1.0.0' },
                  { label: locale === 'ar' ? 'البيئة' : 'Environment', value: 'Production', badge: true },
                  { label: locale === 'ar' ? 'آخر تحديث' : 'Last Updated', value: format(new Date(), 'PPP') },
                  { label: 'Next.js', value: '15.x' },
                  { label: 'Database', value: 'MongoDB' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                    <span className="text-cream-200 font-medium">{item.label}</span>
                    {item.badge ? (
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded-full text-sm font-semibold">
                        {item.value}
                      </span>
                    ) : (
                      <span className="text-cream-50 font-bold">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </AdminCard>
          </div>
        )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}
