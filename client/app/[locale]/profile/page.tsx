'use client';

import { useState, FormEvent } from 'react';
import { ProtectedRoute } from '@/components/auth';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Calendar,
  ArrowLeft,
  Save,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';
import { authService } from '@/lib/services';

function ProfileContent() {
  const { user, refreshUser } = useAuth();
  const locale = useLocale();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Profile form state
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
  });

  // Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleProfileUpdate = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await authService.updateProfile(profileData);
      await refreshUser();
      toast.success(locale === 'ar' ? 'تم تحديث الملف الشخصي بنجاح' : 'Profile updated successfully');
      setIsEditingProfile(false);
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل تحديث الملف الشخصي' : 'Failed to update profile'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error(locale === 'ar' ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error(locale === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters');
      return;
    }

    setIsSubmitting(true);

    try {
      await authService.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      toast.success(locale === 'ar' ? 'تم تغيير كلمة المرور بنجاح' : 'Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsEditingPassword(false);
    } catch (error: any) {
      toast.error(error.message || (locale === 'ar' ? 'فشل تغيير كلمة المرور' : 'Failed to change password'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-white border-b border-forest-100">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link
              href={`/${locale}/dashboard`}
              className="p-2 hover:bg-forest-50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-forest-700" />
            </Link>
            <div>
              <h1 className="font-display text-3xl font-bold text-forest-900">
                {locale === 'ar' ? 'الملف الشخصي' : 'My Profile'}
              </h1>
              <p className="text-forest-600">
                {locale === 'ar' ? 'إدارة معلوماتك الشخصية' : 'Manage your personal information'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <div className="flex items-start justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-forest-900">
                {locale === 'ar' ? 'معلومات الحساب' : 'Account Information'}
              </h2>
              {!isEditingProfile && (
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="px-4 py-2 text-sm font-semibold text-sage-600 hover:text-sage-700 transition-colors"
                >
                  {locale === 'ar' ? 'تعديل' : 'Edit'}
                </button>
              )}
            </div>

            {!isEditingProfile ? (
              <div className="space-y-6">
                {/* Name */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <User className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                    </p>
                    <p className="text-forest-700">
                      {user.firstName} {user.lastName}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <Mail className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                    </p>
                    <p className="text-forest-700">{user.email}</p>
                  </div>
                </div>

                {/* Phone */}
                {user.phone && (
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-sage-100 rounded-xl">
                      <Phone className="w-5 h-5 text-sage-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-forest-900 mb-1">
                        {locale === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                      </p>
                      <p className="text-forest-700">{user.phone}</p>
                    </div>
                  </div>
                )}

                {/* Role */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <ShieldCheck className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'الدور' : 'Role'}
                    </p>
                    <p className="text-forest-700 capitalize">{user.role}</p>
                  </div>
                </div>

                {/* Member Since */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sage-100 rounded-xl">
                    <Calendar className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-forest-900 mb-1">
                      {locale === 'ar' ? 'عضو منذ' : 'Member Since'}
                    </p>
                    <p className="text-forest-700">
                      {new Date(user.createdAt).toLocaleDateString(locale === 'ar' ? 'ar-SY' : 'en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label={locale === 'ar' ? 'الاسم الأول' : 'First Name'}
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                    required
                  />
                  <Input
                    label={locale === 'ar' ? 'اسم العائلة' : 'Last Name'}
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                    required
                  />
                </div>
                <Input
                  label={locale === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                />
                <div className="flex gap-3">
                  <Button type="submit" isLoading={isSubmitting}>
                    <Save className="w-4 h-4 mr-2" />
                    {locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setIsEditingProfile(false)}
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Change Password Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-forest-900 mb-1">
                  {locale === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
                </h2>
                <p className="text-sm text-forest-600">
                  {locale === 'ar' ? 'تحديث كلمة المرور الخاصة بك' : 'Update your password'}
                </p>
              </div>
              {!isEditingPassword && (
                <button
                  onClick={() => setIsEditingPassword(true)}
                  className="px-4 py-2 text-sm font-semibold text-sage-600 hover:text-sage-700 transition-colors"
                >
                  {locale === 'ar' ? 'تغيير' : 'Change'}
                </button>
              )}
            </div>

            {isEditingPassword ? (
              <form onSubmit={handlePasswordChange} className="space-y-6">
                {/* Current Password */}
                <div>
                  <label className="block text-sm font-semibold text-forest-900 mb-2">
                    {locale === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      required
                      className="w-full px-4 py-3 pr-12 bg-forest-50 border border-forest-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-600"
                    >
                      {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-sm font-semibold text-forest-900 mb-2">
                    {locale === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      required
                      minLength={8}
                      className="w-full px-4 py-3 pr-12 bg-forest-50 border border-forest-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-600"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-forest-900 mb-2">
                    {locale === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm New Password'}
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 bg-forest-50 border border-forest-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage-400"
                  />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" isLoading={isSubmitting}>
                    <Lock className="w-4 h-4 mr-2" />
                    {locale === 'ar' ? 'تحديث كلمة المرور' : 'Update Password'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setIsEditingPassword(false);
                      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    }}
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex items-center gap-3 text-forest-600">
                <Lock className="w-5 h-5" />
                <p className="text-sm">
                  {locale === 'ar'
                    ? 'آخر تحديث لكلمة المرور منذ أكثر من 30 يوماً'
                    : 'Last password update was over 30 days ago'}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
