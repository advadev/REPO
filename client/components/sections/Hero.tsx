'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function Hero() {
  const t = useTranslations('home.hero');
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);

  // Scroll-based parallax
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]); // Background moves slower
  const y2 = useTransform(scrollY, [0, 500], [0, -50]); // Content moves up
  const opacity = useTransform(scrollY, [0, 300], [1, 0]); // Fade out on scroll

  // Mouse-based parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x1 = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig);
  const y3 = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), springConfig);
  const x2 = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const y4 = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background Image with Overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: y1 }}
      >
        <Image
          src="/images/image-1.webp"
          alt="American Family Club"
          fill
          className="object-cover scale-110"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-800/80 via-forest-800/70 to-forest-700/60" />
      </motion.div>

      {/* Parallax Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-sage-400/10 rounded-full blur-3xl"
        style={{ x: x1, y: y3 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-cream-300/10 rounded-full blur-3xl"
        style={{ x: x2, y: y4 }}
      />

      {/* Content with Parallax */}
      <motion.div
        className="relative z-10 container mx-auto px-4 text-center text-white"
        style={{ y: y2, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Heritage Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-forest-800/40 backdrop-blur-md border-2 border-cream-200/30 rounded-full"
          >
            <div className="w-2 h-2 bg-cream-200 rounded-full animate-pulse" />
            <span className="text-cream-200 text-sm md:text-base font-medium tracking-widest uppercase">
              {t('subtitle')}
            </span>
            <div className="w-2 h-2 bg-cream-200 rounded-full animate-pulse" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-cream-200 text-lg md:text-xl mb-4 font-medium tracking-wide sr-only"
          >
            {t('subtitle')}
          </motion.p>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl"
          >
            {t('title')}
          </motion.h1>

          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100px' }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="h-1 bg-gradient-to-r from-transparent via-cream-200 to-transparent mx-auto mb-6"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-cream-100"
          >
            {t('description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href={`/${locale}/facilities`}>
              <Button size="lg" variant="secondary">
                {t('cta')}
              </Button>
            </Link>
            <Link href={`/${locale}/menu`}>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20">
                {t('secondaryCta')}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator with Parallax */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{ opacity }}
      >
        <ChevronDown className="w-8 h-8 text-white opacity-75" />
      </motion.div>
    </section>
  );
}
