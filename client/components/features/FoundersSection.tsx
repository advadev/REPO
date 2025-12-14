'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Linkedin, Mail } from 'lucide-react';

interface FoundersSectionProps {
  locale: string;
}

export function FoundersSection({ locale }: FoundersSectionProps) {
  const founders = [
    {
      name: locale === 'ar' ? 'المؤسس الأول' : 'Founder One',
      role: locale === 'ar' ? 'الرئيس التنفيذي' : 'Chief Executive Officer',
      bio: {
        en: 'Bringing years of Western business experience back home to create world-class standards in Syria.',
        ar: 'جلب سنوات من الخبرة التجارية الغربية إلى الوطن لإنشاء معايير عالمية في سوريا.',
      },
      image: '/images/founder-1.webp', // Placeholder
      linkedin: '#',
      email: 'founder1@afc.sy',
    },
    {
      name: locale === 'ar' ? 'المؤسس الثاني' : 'Founder Two',
      role: locale === 'ar' ? 'المدير التنفيذي للعمليات' : 'Chief Operating Officer',
      bio: {
        en: 'Passionate about hospitality and creating memorable experiences that rival the best in the world.',
        ar: 'شغوف بالضيافة وخلق تجارب لا تُنسى تنافس الأفضل في العالم.',
      },
      image: '/images/founder-2.webp', // Placeholder
      linkedin: '#',
      email: 'founder2@afc.sy',
    },
    {
      name: locale === 'ar' ? 'المؤسس الثالث' : 'Founder Three',
      role: locale === 'ar' ? 'المدير الإبداعي' : 'Creative Director',
      bio: {
        en: 'Combining Syrian heritage with modern design to create spaces that feel both authentic and premium.',
        ar: 'الجمع بين التراث السوري والتصميم الحديث لخلق مساحات تبدو أصيلة وفاخرة.',
      },
      image: '/images/founder-3.webp', // Placeholder
      linkedin: '#',
      email: 'founder3@afc.sy',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-forest-100 text-forest-700 rounded-full text-sm font-semibold mb-4">
            <Users className="w-4 h-4" />
            {locale === 'ar' ? 'المؤسسون' : 'The Founders'}
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-forest-900 mb-6">
            {locale === 'ar'
              ? 'التقِ بالمؤسسين'
              : 'Meet the Founders'}
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            {locale === 'ar'
              ? 'ثلاثة سوريين مع رؤية مشتركة - إعادة بناء سوريا بمعايير عالمية'
              : 'Three Syrians with a shared vision - rebuilding Syria with world-class standards'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />

              <div className="relative bg-cream-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
                {/* Image Placeholder */}
                <div className="relative h-80 bg-gradient-to-br from-forest-200 to-sage-200 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-forest-600 to-sage-600 flex items-center justify-center">
                    <Users className="w-16 h-16 text-white" />
                  </div>
                  {/* When you have real images, replace with: */}
                  {/* <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover"
                  /> */}
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-forest-900 mb-1">
                    {founder.name}
                  </h3>
                  <p className="text-sage-600 font-semibold mb-4">
                    {founder.role}
                  </p>
                  <p className="text-forest-600 leading-relaxed text-sm mb-6">
                    {founder.bio[locale as 'en' | 'ar']}
                  </p>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <a
                      href={founder.linkedin}
                      className="p-2.5 bg-forest-100 hover:bg-forest-200 rounded-lg transition-colors group"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5 text-forest-600 group-hover:text-forest-700" />
                    </a>
                    <a
                      href={`mailto:${founder.email}`}
                      className="p-2.5 bg-sage-100 hover:bg-sage-200 rounded-lg transition-colors group"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5 text-sage-600 group-hover:text-sage-700" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-forest-500 italic text-sm">
            {locale === 'ar'
              ? '* الأسماء والصور سيتم تحديثها قريباً'
              : '* Names and photos will be updated soon'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
