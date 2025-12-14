'use client';

import { useState, FormEvent } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { toast } from 'sonner';
import { contactApi } from '@/lib/api';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    setIsSubmitting(true);

    try {
      // Mock API call for development - replace with real API
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // await contactApi.submit({ ...formData, language: locale });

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
    } catch (error) {
      toast.error(t('error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 hover:opacity-20 blur-lg transition duration-500" />

      {/* Form Card */}
      <div className="relative bg-white rounded-3xl shadow-xl p-8 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              id="name"
              name="name"
              label={t('name')}
              placeholder={t('namePlaceholder')}
              value={formData.name}
              onChange={handleChange}
              required
              className="border-forest-200 focus:border-sage-400 focus:ring-sage-400/20"
            />

            <Input
              id="email"
              name="email"
              type="email"
              label={t('email')}
              placeholder={t('emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              required
              className="border-forest-200 focus:border-sage-400 focus:ring-sage-400/20"
            />
          </div>

          {/* Phone & Subject Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              id="phone"
              name="phone"
              type="tel"
              label={t('phone')}
              placeholder={t('phonePlaceholder')}
              value={formData.phone}
              onChange={handleChange}
              className="border-forest-200 focus:border-sage-400 focus:ring-sage-400/20"
            />

            <Input
              id="subject"
              name="subject"
              label={t('subject')}
              placeholder={t('subjectPlaceholder')}
              value={formData.subject}
              onChange={handleChange}
              required
              className="border-forest-200 focus:border-sage-400 focus:ring-sage-400/20"
            />
          </div>

          {/* Message */}
          <Textarea
            id="message"
            name="message"
            label={t('message')}
            placeholder={t('messagePlaceholder')}
            value={formData.message}
            onChange={handleChange}
            rows={6}
            required
            className="border-forest-200 focus:border-sage-400 focus:ring-sage-400/20"
          />

          {/* Submit Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-to-r from-forest-700 to-forest-600 hover:from-forest-800 hover:to-forest-700 text-cream-50 shadow-xl shadow-forest-500/30 transition-all duration-300"
              isLoading={isSubmitting}
            >
              {isSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  {t('sent')}
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  {t('submit')}
                </>
              )}
            </Button>
          </motion.div>

          {/* Privacy Note */}
          <p className="text-xs text-forest-600 text-center pt-2">
            {t('privacy')}
          </p>
        </form>
      </div>
    </motion.div>
  );
}
