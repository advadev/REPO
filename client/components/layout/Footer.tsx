'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const navLinks = [
    { key: 'home', href: '/' },
    { key: 'facilities', href: '/facilities' },
    { key: 'menu', href: '/menu' },
    { key: 'events', href: '/events' },
    { key: 'about', href: '/about' },
    { key: 'contact', href: '/contact' },
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://facebook.com/americanfamilyclub',
      color: 'hover:bg-blue-600',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/americanfamilyclub',
      color: 'hover:bg-pink-600',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/afc_aleppo',
      color: 'hover:bg-sky-500',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com/company/american-family-club',
      color: 'hover:bg-blue-700',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      href: 'https://youtube.com/@americanfamilyclub',
      color: 'hover:bg-red-600',
    },
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);

    try {
      // Mock API call - replace with real API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setIsSubscribed(true);
      toast.success(t('newsletter.success'));
      setEmail('');

      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    } catch (error) {
      toast.error(t('newsletter.error'));
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 text-cream-50 overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative container mx-auto px-4 pt-16 pb-8">
        {/* Newsletter Section */}
        <div className="mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-500/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-4">
                <Sparkles className="w-4 h-4 text-sage-300" />
                <span className="text-sm font-semibold text-sage-200 uppercase tracking-wider">
                  {t('newsletter.badge')}
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-cream-50 mb-3">
                {t('newsletter.title')}
              </h2>
              <p className="text-cream-300 text-lg mb-8 max-w-2xl mx-auto">
                {t('newsletter.subtitle')}
              </p>

              {/* Newsletter Form */}
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('newsletter.placeholder')}
                    required
                    className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-cream-50 placeholder-cream-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition-all"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      type="submit"
                      size="lg"
                      isLoading={isSubscribing}
                      className="bg-gradient-to-r from-sage-500 to-sage-600 hover:from-sage-600 hover:to-sage-700 text-white px-8 rounded-full shadow-xl transition-all"
                    >
                      {isSubscribed ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </Button>
                  </motion.div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* About Section - Takes 2 columns on large screens */}
          <div className="lg:col-span-2 space-y-6">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3 group">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-sage-400/30 group-hover:ring-sage-400/60 transition-all">
                <Image
                  src="/images/logo.jpg"
                  alt="American Family Club Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-cream-50">
                  American Family Club
                </h3>
                <p className="text-xs text-sage-300 tracking-wider">
                  {t('tagline')}
                </p>
              </div>
            </Link>

            <p className="text-cream-300 leading-relaxed">
              {t('description')}
            </p>

            {/* Heritage Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="w-12 h-12 bg-gradient-to-r from-sage-500 to-forest-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">Est.</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-sage-300">1876</p>
                <p className="text-xs text-cream-400">{t('heritage')}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-display font-bold text-cream-50 mb-4">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-cream-300 hover:text-sage-300 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-sage-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-display font-bold text-cream-50 mb-4">
              {t('contactTitle')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-cream-300 group">
                <div className="p-2 bg-sage-500/20 rounded-lg group-hover:bg-sage-500/30 transition-colors">
                  <MapPin className="w-4 h-4 text-sage-400" />
                </div>
                <span className="text-sm">{t('address')}</span>
              </li>
              <li className="flex items-start gap-3 text-cream-300 group">
                <div className="p-2 bg-sage-500/20 rounded-lg group-hover:bg-sage-500/30 transition-colors">
                  <Phone className="w-4 h-4 text-sage-400" />
                </div>
                <span className="text-sm">{t('phone')}</span>
              </li>
              <li className="flex items-start gap-3 text-cream-300 group">
                <div className="p-2 bg-sage-500/20 rounded-lg group-hover:bg-sage-500/30 transition-colors">
                  <Mail className="w-4 h-4 text-sage-400" />
                </div>
                <span className="text-sm">{t('email')}</span>
              </li>
              <li className="flex items-start gap-3 text-cream-300 group">
                <div className="p-2 bg-sage-500/20 rounded-lg group-hover:bg-sage-500/30 transition-colors">
                  <Clock className="w-4 h-4 text-sage-400" />
                </div>
                <span className="text-sm">{t('hours')}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-display font-bold text-cream-50 mb-4">
              {t('followUs')}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 bg-white/10 backdrop-blur-sm rounded-xl transition-all ${social.color}`}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
            <p className="text-sm text-cream-400 mt-4">
              {t('socialText')}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream-400">
            <p>© {currentYear} {t('copyright')}</p>
            <div className="flex items-center gap-6">
              <Link href={`/${locale}/privacy`} className="hover:text-sage-300 transition-colors">
                {t('privacy')}
              </Link>
              <Link href={`/${locale}/terms`} className="hover:text-sage-300 transition-colors">
                {t('terms')}
              </Link>
            </div>
            <p className="text-center">{t('builtWith')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
