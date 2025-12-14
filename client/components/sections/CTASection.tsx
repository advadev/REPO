'use client';

import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function CTASection() {
  const t = useTranslations('home.cta');
  const locale = useLocale();

  const benefits = [
    'exclusiveAccess',
    'premiumFacilities',
    'familyEvents',
    'memberDiscounts',
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-forest-700 via-forest-800 to-forest-900 text-cream-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cream-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cream-200/10 backdrop-blur-sm rounded-full mb-6 border border-cream-200/20">
              <div className="w-2 h-2 bg-sage-300 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-cream-200">{t('badge')}</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {t('title')}
            </h2>
            <p className="text-cream-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              {t('description')}
            </p>

            {/* Benefits List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left max-w-2xl mx-auto">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-4 py-3 rounded-lg"
                >
                  <CheckCircle2 className="w-5 h-5 text-sage-300 flex-shrink-0" />
                  <span className="text-cream-100">{t(`benefits.${benefit}`)}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href={`/${locale}/contact`}>
                <Button size="lg" variant="secondary" className="group">
                  {t('primaryButton')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href={`/${locale}/facilities`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-2 border-cream-200 text-cream-50 hover:bg-cream-200 hover:text-forest-800"
                >
                  {t('secondaryButton')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-cream-200/30 to-transparent mt-12"
          />
        </div>
      </div>
    </section>
  );
}
