'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Lock, Mail, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/lib/contexts/AuthContext';
import { toast } from 'sonner';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, loading, user } = useAuth();
  const router = useRouter();
  const locale = useLocale();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      // Redirect based on role
      const redirectPath = user.role === 'admin' ? `/${locale}/admin` : `/${locale}/dashboard`;
      router.push(redirectPath);
    }
  }, [user, router, locale]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const result = await login({ email, password });
      toast.success(locale === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Login successful');

      // Redirect based on role
      const redirectPath = result.user.role === 'admin' ? `/${locale}/admin` : `/${locale}/dashboard`;
      router.push(redirectPath);
    } catch (error: any) {
      const errorMessage = error.message || (locale === 'ar' ? 'فشل تسجيل الدخول' : 'Login failed');
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 flex items-center justify-center px-4 py-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Back to Home Link */}
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-cream-200 hover:text-cream-50 transition-colors mb-8"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {locale === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
        </Link>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-20 blur-xl" />

          {/* Card Content */}
          <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            {/* Logo & Title */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-forest-700 to-forest-600 rounded-full mb-4 shadow-lg">
                <Lock className="w-10 h-10 text-cream-50" />
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-forest-900 mb-2">
                {locale === 'ar' ? 'تسجيل الدخول' : 'Welcome Back'}
              </h1>
              <p className="text-forest-600">
                {locale === 'ar'
                  ? 'قم بتسجيل الدخول للوصول إلى لوحة التحكم'
                  : 'Sign in to access your dashboard'}
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </motion.div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-forest-900 mb-2">
                  {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-forest-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder={locale === 'ar' ? 'admin@afcaleppo.com' : 'admin@afcaleppo.com'}
                    className="w-full pl-12 pr-4 py-3.5 bg-forest-50 border border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-forest-900 mb-2">
                  {locale === 'ar' ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-forest-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder={locale === 'ar' ? '••••••••' : '••••••••'}
                    className="w-full pl-12 pr-12 py-3.5 bg-forest-50 border border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-forest-400 hover:text-forest-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-forest-700 to-forest-600 hover:from-forest-800 hover:to-forest-700 text-cream-50 shadow-xl shadow-forest-500/30 transition-all duration-300"
                  isLoading={loading}
                >
                  <LogIn className="w-5 h-5 mr-2" />
                  {locale === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                </Button>
              </motion.div>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 p-4 bg-sage-50 border border-sage-200 rounded-2xl">
              <p className="text-xs font-semibold text-forest-900 mb-2 text-center">
                {locale === 'ar' ? 'بيانات الدخول التجريبية:' : 'Demo Credentials:'}
              </p>
              <div className="space-y-1 text-xs text-forest-700">
                <p className="text-center">
                  <span className="font-semibold">{locale === 'ar' ? 'مدير:' : 'Admin:'}</span> admin@afcaleppo.com / Admin123!
                </p>
                <p className="text-center">
                  <span className="font-semibold">{locale === 'ar' ? 'موظف:' : 'Staff:'}</span> staff@afcaleppo.com / Staff123!
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Text */}
        <p className="text-center text-cream-300 text-sm mt-8">
          {locale === 'ar'
            ? 'نادي العائلة الأمريكية © 2025. جميع الحقوق محفوظة.'
            : 'American Family Club © 2025. All rights reserved.'}
        </p>
      </div>
    </main>
  );
}
