'use client';

import { useState, FormEvent } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { useSubmitInquiry } from '@/hooks';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, User, Mail, Phone, FileText, MessageSquare } from 'lucide-react';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const submitInquiry = useSubmitInquiry();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await submitInquiry.mutateAsync(formData);

      setIsSuccess(true);
      toast.success(t('success'));

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });

      // Reset success state after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error: any) {
      toast.error(error.message || t('error'));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Outer Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-sage-400 via-forest-400 to-sage-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition duration-700" />

      {/* Form Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-forest-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name Input */}
            <div className="group">
              <label htmlFor="name" className="block text-sm font-bold text-forest-900 mb-3 uppercase tracking-wider">
                {t('name')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-forest-400 group-focus-within:text-sage-500 transition-colors" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('namePlaceholder')}
                  required
                  className="w-full pl-14 pr-5 py-4 bg-forest-50/50 border-2 border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400/60 focus:outline-none focus:border-sage-400 focus:ring-4 focus:ring-sage-400/20 focus:bg-white transition-all duration-300 font-medium"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-bold text-forest-900 mb-3 uppercase tracking-wider">
                {t('email')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-forest-400 group-focus-within:text-sage-500 transition-colors" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('emailPlaceholder')}
                  required
                  className="w-full pl-14 pr-5 py-4 bg-forest-50/50 border-2 border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400/60 focus:outline-none focus:border-sage-400 focus:ring-4 focus:ring-sage-400/20 focus:bg-white transition-all duration-300 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Phone & Subject Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone Input */}
            <div className="group">
              <label htmlFor="phone" className="block text-sm font-bold text-forest-900 mb-3 uppercase tracking-wider">
                {t('phone')} <span className="text-forest-400 text-xs normal-case">(Optional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Phone className="w-5 h-5 text-forest-400 group-focus-within:text-sage-500 transition-colors" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t('phonePlaceholder')}
                  className="w-full pl-14 pr-5 py-4 bg-forest-50/50 border-2 border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400/60 focus:outline-none focus:border-sage-400 focus:ring-4 focus:ring-sage-400/20 focus:bg-white transition-all duration-300 font-medium"
                />
              </div>
            </div>

            {/* Subject Input */}
            <div className="group">
              <label htmlFor="subject" className="block text-sm font-bold text-forest-900 mb-3 uppercase tracking-wider">
                {t('subject')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <FileText className="w-5 h-5 text-forest-400 group-focus-within:text-sage-500 transition-colors" />
                </div>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t('subjectPlaceholder')}
                  required
                  className="w-full pl-14 pr-5 py-4 bg-forest-50/50 border-2 border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400/60 focus:outline-none focus:border-sage-400 focus:ring-4 focus:ring-sage-400/20 focus:bg-white transition-all duration-300 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Message Textarea */}
          <div className="group">
            <label htmlFor="message" className="block text-sm font-bold text-forest-900 mb-3 uppercase tracking-wider">
              {t('message')}
            </label>
            <div className="relative">
              <div className="absolute top-4 left-5 pointer-events-none">
                <MessageSquare className="w-5 h-5 text-forest-400 group-focus-within:text-sage-500 transition-colors" />
              </div>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder={t('messagePlaceholder')}
                required
                className="w-full pl-14 pr-5 py-4 bg-forest-50/50 border-2 border-forest-200 rounded-2xl text-forest-900 placeholder-forest-400/60 focus:outline-none focus:border-sage-400 focus:ring-4 focus:ring-sage-400/20 focus:bg-white transition-all duration-300 font-medium resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              size="lg"
              className="w-full relative bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 hover:from-forest-800 hover:via-forest-700 hover:to-forest-800 text-cream-50 font-bold text-lg py-5 shadow-2xl shadow-forest-500/40 hover:shadow-forest-600/50 transition-all duration-300 overflow-hidden group"
              isLoading={submitInquiry.isPending}
            >
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />

              <span className="relative flex items-center justify-center gap-3">
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="w-6 h-6" />
                    {t('sent')}
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    {t('submit')}
                  </>
                )}
              </span>
            </Button>
          </motion.div>

          {/* Privacy Note with Icon */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <div className="w-1 h-1 bg-sage-500 rounded-full" />
            <p className="text-xs text-forest-600 text-center">
              {t('privacy')}
            </p>
            <div className="w-1 h-1 bg-sage-500 rounded-full" />
          </div>
        </form>
      </div>
    </motion.div>
  );
}
