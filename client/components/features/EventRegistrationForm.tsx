'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Calendar, Users } from 'lucide-react';
import { toast } from 'sonner';

interface Event {
  _id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  capacity: number;
  registeredCount: number;
  price: number;
}

interface EventRegistrationFormProps {
  event: Event;
  locale: string;
  isPast: boolean;
  isFull: boolean;
}

export function EventRegistrationForm({ event, locale, isPast, isFull }: EventRegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    numberOfPeople: '1',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success(
      locale === 'ar'
        ? 'تم تسجيلك بنجاح! سنرسل لك تأكيد عبر البريد الإلكتروني.'
        : 'Registration successful! We\'ll send you a confirmation email.'
    );

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', numberOfPeople: '1' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const spotsLeft = event.capacity - event.registeredCount;
  const canRegister = !isPast && !isFull;

  if (isPast) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-12">
        <div className="text-center py-16">
          <div className="inline-flex p-6 bg-forest-100 rounded-full mb-6">
            <Calendar className="w-16 h-16 text-forest-600" />
          </div>
          <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">
            {locale === 'ar' ? 'انتهت الفعالية' : 'Event Has Passed'}
          </h3>
          <p className="text-forest-600 max-w-md mx-auto">
            {locale === 'ar'
              ? 'عذراً، هذه الفعالية قد انتهت بالفعل. تحقق من الفعاليات القادمة!'
              : 'Sorry, this event has already passed. Check out our upcoming events!'}
          </p>
        </div>
      </div>
    );
  }

  if (isFull) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-12">
        <div className="text-center py-16">
          <div className="inline-flex p-6 bg-red-100 rounded-full mb-6">
            <Users className="w-16 h-16 text-red-600" />
          </div>
          <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">
            {locale === 'ar' ? 'التسجيل مكتمل' : 'Registration Full'}
          </h3>
          <p className="text-forest-600 max-w-md mx-auto">
            {locale === 'ar'
              ? 'عذراً، هذه الفعالية قد وصلت للحد الأقصى من المشاركين.'
              : 'Sorry, this event has reached maximum capacity.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative group"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300 rounded-3xl" />

      {/* Form Card */}
      <div className="relative bg-white rounded-3xl shadow-xl p-8 md:p-12">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-forest-100 text-forest-700 rounded-full text-sm font-semibold mb-4">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-forest-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-500" />
            </span>
            {locale === 'ar' ? 'سجل الآن' : 'Register Now'}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-forest-900 mb-3">
            {locale === 'ar' ? 'تسجيل الفعالية' : 'Event Registration'}
          </h2>
          <p className="text-forest-600 text-lg">
            {locale === 'ar'
              ? 'املأ النموذج أدناه لتأكيد حضورك'
              : 'Fill out the form below to confirm your attendance'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-forest-900 mb-2">
                {locale === 'ar' ? 'الاسم الكامل' : 'Full Name'}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream-50 border border-forest-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-forest-900 transition-all"
                placeholder={locale === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-forest-900 mb-2">
                {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream-50 border border-forest-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-forest-900 transition-all"
                placeholder={locale === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-forest-900 mb-2">
                {locale === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-cream-50 border border-forest-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-forest-900 transition-all"
                placeholder={locale === 'ar' ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
              />
            </div>

            {/* Number of People */}
            <div>
              <label htmlFor="numberOfPeople" className="block text-sm font-semibold text-forest-900 mb-2">
                {locale === 'ar' ? 'عدد الأشخاص' : 'Number of People'}
              </label>
              <input
                type="number"
                id="numberOfPeople"
                name="numberOfPeople"
                value={formData.numberOfPeople}
                onChange={handleChange}
                min="1"
                max={spotsLeft}
                required
                className="w-full px-4 py-3 bg-cream-50 border border-forest-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent text-forest-900 transition-all"
              />
              <p className="text-xs text-forest-500 mt-2">
                {locale === 'ar' ? `الحد الأقصى: ${spotsLeft} شخص` : `Maximum: ${spotsLeft} people`}
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting || isSubmitted}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full px-8 py-4 rounded-xl font-semibold text-white transition-all shadow-lg ${
              isSubmitted
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-gradient-to-r from-forest-700 to-forest-600 hover:from-forest-600 hover:to-forest-500'
            } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg`}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {locale === 'ar' ? 'جارٍ التسجيل...' : 'Submitting...'}
              </>
            ) : isSubmitted ? (
              <>
                <CheckCircle2 className="w-6 h-6" />
                {locale === 'ar' ? 'تم التسجيل بنجاح!' : 'Registered Successfully!'}
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                {locale === 'ar' ? 'تأكيد التسجيل' : 'Confirm Registration'}
              </>
            )}
          </motion.button>

          {/* Privacy Note */}
          <p className="text-xs text-forest-500 text-center mt-4">
            {locale === 'ar'
              ? 'بالتسجيل، فإنك توافق على شروط الخدمة وسياسة الخصوصية الخاصة بنا.'
              : 'By registering, you agree to our Terms of Service and Privacy Policy.'}
          </p>
        </form>
      </div>
    </motion.div>
  );
}
