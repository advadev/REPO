'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  Globe,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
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
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'social' | 'system'>('general');
  const [isSaving, setIsSaving] = useState(false);

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'American Family Club',
    siteNameAr: 'نادي العائلة الأمريكية',
    tagline: 'A Heritage of Excellence Since 1876',
    taglineAr: 'تراث من التميز منذ عام 1876',
    description:
      'American Family Club in Aleppo is a premier heritage club offering world-class facilities, events, and dining experiences.',
    descriptionAr:
      'نادي العائلة الأمريكية في حلب هو نادٍ تراثي رائد يقدم مرافق وفعاليات وتجارب طعام عالمية المستوى.',
  });

  // Contact Settings
  const [contactSettings, setContactSettings] = useState({
    email: 'info@afcaleppo.com',
    phone: '+963 21 123 4567',
    whatsapp: '+963 21 123 4567',
    address: 'Heritage District, Aleppo, Syria',
    addressAr: 'حي التراث، حلب، سوريا',
    workingHours: 'Saturday - Thursday: 8:00 AM - 11:00 PM',
    workingHoursAr: 'السبت - الخميس: 8:00 صباحاً - 11:00 مساءً',
  });

  // Social Media Settings
  const [socialSettings, setSocialSettings] = useState({
    facebook: 'https://facebook.com/afcaleppo',
    instagram: 'https://instagram.com/afcaleppo',
    twitter: 'https://twitter.com/afcaleppo',
    linkedin: 'https://linkedin.com/company/afcaleppo',
  });

  const handleSaveGeneral = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success(locale === 'ar' ? 'تم حفظ الإعدادات العامة' : 'General settings saved successfully');
  };

  const handleSaveContact = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success(locale === 'ar' ? 'تم حفظ معلومات الاتصال' : 'Contact information saved successfully');
  };

  const handleSaveSocial = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success(locale === 'ar' ? 'تم حفظ روابط التواصل الاجتماعي' : 'Social media links saved successfully');
  };

  return (
    <AdminLayout>
      <AdminPageWrapper
        title={locale === 'ar' ? 'الإعدادات' : 'Settings'}
        description={locale === 'ar' ? 'إدارة إعدادات التطبيق والتكوين' : 'Manage application settings and configuration'}
        icon={<SettingsIcon className="w-7 h-7 text-white" />}
      >
      {/* Tabs */}
      <AdminCard delay={0.1} className="mb-8">
        <div className="flex gap-2 overflow-x-auto">
          {[
            { value: 'general' as const, labelEn: 'General', labelAr: 'عام', icon: Globe },
            { value: 'contact' as const, labelEn: 'Contact', labelAr: 'اتصال', icon: Mail },
            { value: 'social' as const, labelEn: 'Social Media', labelAr: 'تواصل اجتماعي', icon: Facebook },
            { value: 'system' as const, labelEn: 'System Info', labelAr: 'معلومات النظام', icon: Server },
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
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, siteName: e.target.value })
                  }
                />
                <Input
                  label={locale === 'ar' ? 'اسم الموقع (عربي)' : 'Site Name (Arabic)'}
                  value={generalSettings.siteNameAr}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, siteNameAr: e.target.value })
                  }
                  dir="rtl"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label={locale === 'ar' ? 'الشعار (إنجليزي)' : 'Tagline (English)'}
                  value={generalSettings.tagline}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, tagline: e.target.value })
                  }
                />
                <Input
                  label={locale === 'ar' ? 'الشعار (عربي)' : 'Tagline (Arabic)'}
                  value={generalSettings.taglineAr}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, taglineAr: e.target.value })
                  }
                  dir="rtl"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Textarea
                  label={locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}
                  value={generalSettings.description}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, description: e.target.value })
                  }
                  rows={4}
                />
                <Textarea
                  label={locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}
                  value={generalSettings.descriptionAr}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, descriptionAr: e.target.value })
                  }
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
                  {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-400" />
                  <input
                    type="email"
                    value={contactSettings.email}
                    onChange={(e) =>
                      setContactSettings({ ...contactSettings, email: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'الهاتف' : 'Phone Number'}
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-400" />
                  <input
                    type="tel"
                    value={contactSettings.phone}
                    onChange={(e) =>
                      setContactSettings({ ...contactSettings, phone: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">
                {locale === 'ar' ? 'واتساب' : 'WhatsApp'}
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage-400" />
                <input
                  type="tel"
                  value={contactSettings.whatsapp}
                  onChange={(e) =>
                    setContactSettings({ ...contactSettings, whatsapp: e.target.value })
                  }
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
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
                    onChange={(e) =>
                      setContactSettings({ ...contactSettings, address: e.target.value })
                    }
                    rows={3}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors resize-none"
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
                    onChange={(e) =>
                      setContactSettings({ ...contactSettings, addressAr: e.target.value })
                    }
                    dir="rtl"
                    rows={3}
                    className="w-full pr-12 pl-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label={locale === 'ar' ? 'ساعات العمل (إنجليزي)' : 'Working Hours (English)'}
                value={contactSettings.workingHours}
                onChange={(e) =>
                  setContactSettings({ ...contactSettings, workingHours: e.target.value })
                }
              />
              <Input
                label={locale === 'ar' ? 'ساعات العمل (عربي)' : 'Working Hours (Arabic)'}
                value={contactSettings.workingHoursAr}
                onChange={(e) =>
                  setContactSettings({ ...contactSettings, workingHoursAr: e.target.value })
                }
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

      {/* Social Media Settings */}
      {activeTab === 'social' && (
        <AdminCard delay={0.2}>
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
            <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center">
              <Facebook className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-cream-50">
                {locale === 'ar' ? 'روابط التواصل الاجتماعي' : 'Social Media Links'}
              </h2>
              <p className="text-cream-200 text-sm">
                {locale === 'ar' ? 'حسابات التواصل الاجتماعي' : 'Social media accounts'}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">Facebook</label>
              <div className="relative">
                <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  type="url"
                  value={socialSettings.facebook}
                  onChange={(e) =>
                    setSocialSettings({ ...socialSettings, facebook: e.target.value })
                  }
                  placeholder="https://facebook.com/yourpage"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">Instagram</label>
              <div className="relative">
                <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
                <input
                  type="url"
                  value={socialSettings.instagram}
                  onChange={(e) =>
                    setSocialSettings({ ...socialSettings, instagram: e.target.value })
                  }
                  placeholder="https://instagram.com/yourprofile"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">Twitter</label>
              <div className="relative">
                <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-400" />
                <input
                  type="url"
                  value={socialSettings.twitter}
                  onChange={(e) =>
                    setSocialSettings({ ...socialSettings, twitter: e.target.value })
                  }
                  placeholder="https://twitter.com/yourhandle"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-cream-50 mb-2">LinkedIn</label>
              <div className="relative">
                <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  type="url"
                  value={socialSettings.linkedin}
                  onChange={(e) =>
                    setSocialSettings({ ...socialSettings, linkedin: e.target.value })
                  }
                  placeholder="https://linkedin.com/company/yourcompany"
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-cream-200/20 bg-forest-800/50 text-cream-50 placeholder:text-cream-400 focus:border-sage-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={handleSaveSocial} isLoading={isSaving} variant="sage">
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
                  {locale === 'ar' ? 'معلومات عن حالة النظام' : 'Information about system status'}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-400/20 rounded-2xl">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-cream-200">
                    {locale === 'ar' ? 'حالة الخادم' : 'Server Status'}
                  </p>
                  <p className="text-lg font-bold text-green-400">
                    {locale === 'ar' ? 'متصل' : 'Online'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-400/20 rounded-2xl">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Database className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-cream-200">
                    {locale === 'ar' ? 'قاعدة البيانات' : 'Database'}
                  </p>
                  <p className="text-lg font-bold text-blue-400">
                    {locale === 'ar' ? 'متصلة' : 'Connected'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-purple-500/10 border border-purple-400/20 rounded-2xl">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-cream-200">
                    {locale === 'ar' ? 'الأمان' : 'Security'}
                  </p>
                  <p className="text-lg font-bold text-purple-400">
                    {locale === 'ar' ? 'نشط' : 'Active'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-orange-500/10 border border-orange-400/20 rounded-2xl">
                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-cream-200">
                    {locale === 'ar' ? 'وقت التشغيل' : 'Uptime'}
                  </p>
                  <p className="text-lg font-bold text-orange-400">99.9%</p>
                </div>
              </div>
            </div>
          </AdminCard>

          {/* System Information */}
          <AdminCard delay={0.3}>
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200/20">
              <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                <Info className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-cream-50">
                  {locale === 'ar' ? 'معلومات النظام' : 'System Information'}
                </h2>
                <p className="text-cream-200 text-sm">
                  {locale === 'ar' ? 'تفاصيل حول النظام' : 'Details about the system'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">
                  {locale === 'ar' ? 'الإصدار' : 'Version'}
                </span>
                <span className="text-cream-50 font-bold">1.0.0</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">
                  {locale === 'ar' ? 'البيئة' : 'Environment'}
                </span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-400/30 rounded-full text-sm font-semibold">
                  Production
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">
                  {locale === 'ar' ? 'آخر تحديث' : 'Last Updated'}
                </span>
                <span className="text-cream-50 font-bold">
                  {format(new Date(), 'PPP')}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">Node.js</span>
                <span className="text-cream-50 font-bold">v20.x</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">Next.js</span>
                <span className="text-cream-50 font-bold">16.0.1</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-forest-800/30 border border-cream-200/10 rounded-2xl">
                <span className="text-cream-200 font-medium">Database</span>
                <span className="text-cream-50 font-bold">MongoDB</span>
              </div>
            </div>
          </AdminCard>

          {/* Info Notice */}
          <AdminCard delay={0.4} className="bg-gradient-to-r from-sage-500/20 to-forest-700/20 border-sage-400/30">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-sage-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Info className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-cream-50 mb-2">
                  {locale === 'ar' ? 'ملاحظة' : 'Note'}
                </h3>
                <p className="text-cream-200 text-sm">
                  {locale === 'ar'
                    ? 'معلومات النظام للعرض فقط. للحصول على تغييرات في البنية التحتية، يرجى الاتصال بمسؤول النظام.'
                    : 'System information is read-only. For infrastructure changes, please contact the system administrator.'}
                </p>
              </div>
            </div>
          </AdminCard>
        </div>
      )}
      </AdminPageWrapper>
    </AdminLayout>
  );
}
