'use client';

import { motion } from 'framer-motion';
import { Globe, Heart, Home, Plane } from 'lucide-react';

interface OurStoryProps {
  locale: string;
}

export function OurStory({ locale }: OurStoryProps) {
  const timeline = [
    {
      icon: Home,
      year: locale === 'ar' ? 'البداية' : 'The Beginning',
      title: {
        en: 'Life in Syria',
        ar: 'الحياة في سوريا',
      },
      description: {
        en: 'Three young Syrians living their dreams in their homeland, passionate about creating something meaningful.',
        ar: 'ثلاثة شباب سوريين يعيشون أحلامهم في وطنهم، متحمسون لخلق شيء ذي معنى.',
      },
    },
    {
      icon: Plane,
      year: locale === 'ar' ? 'الرحيل' : 'The Journey',
      title: {
        en: 'Moving to the West',
        ar: 'الانتقال إلى الغرب',
      },
      description: {
        en: 'The war forced them to leave. They moved to the West, experienced world-class standards, and never forgot home.',
        ar: 'أجبرتهم الحرب على المغادرة. انتقلوا إلى الغرب، واختبروا المعايير العالمية، ولم ينسوا أبداً الوطن.',
      },
    },
    {
      icon: Globe,
      year: locale === 'ar' ? 'التعلم' : 'Learning',
      title: {
        en: 'Western Experience',
        ar: 'الخبرة الغربية',
      },
      description: {
        en: 'Years spent experiencing American and Western quality - from hospitality to community spaces, learning what makes places truly special.',
        ar: 'سنوات قضوها في تجربة الجودة الأمريكية والغربية - من الضيافة إلى المساحات المجتمعية، تعلموا ما يجعل الأماكن مميزة حقاً.',
      },
    },
    {
      icon: Heart,
      year: locale === 'ar' ? 'العودة' : 'The Return',
      title: {
        en: 'Back to Syria',
        ar: 'العودة إلى سوريا',
      },
      description: {
        en: 'With a vision to rebuild, they returned home. Their mission: bring world-class standards to Syria and create a place that combines the best of both worlds.',
        ar: 'برؤية لإعادة البناء، عادوا إلى الوطن. مهمتهم: جلب المعايير العالمية إلى سوريا وإنشاء مكان يجمع بين أفضل ما في العالمين.',
      },
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-forest-100 text-forest-700 rounded-full text-sm font-semibold mb-4">
            <Globe className="w-4 h-4" />
            {locale === 'ar' ? 'رحلتنا' : 'Our Journey'}
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-forest-900 mb-6">
            {locale === 'ar'
              ? 'من سوريا إلى الغرب والعودة'
              : 'From Syria to the West and Back'}
          </h2>
          <p className="text-lg text-forest-600 leading-relaxed">
            {locale === 'ar'
              ? 'قصة ثلاثة مؤسسين عادوا لإعادة بناء سوريا بأفضل ما تعلموه من العالم'
              : 'The story of three founders who returned to rebuild Syria with the best they learned from the world'}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line - Hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage-300 via-forest-300 to-sage-300 -translate-x-1/2" />

          <div className="space-y-12 md:space-y-20">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-sage-100 text-sage-700 rounded-full text-sm font-bold mb-4">
                      {item.year}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-forest-900 mb-3">
                      {item.title[locale as 'en' | 'ar']}
                    </h3>
                    <p className="text-forest-600 leading-relaxed">
                      {item.description[locale as 'en' | 'ar']}
                    </p>
                  </div>
                </div>

                {/* Icon - Center on desktop */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-sage-500 to-forest-500 rounded-full items-center justify-center shadow-lg z-10">
                  <item.icon className="w-8 h-8 text-white" />
                </div>

                {/* Icon - Left on mobile */}
                <div className="md:hidden flex w-12 h-12 bg-gradient-to-br from-sage-500 to-forest-500 rounded-full items-center justify-center shadow-lg">
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-3xl mx-auto text-center"
        >
          <div className="bg-gradient-to-br from-sage-50 to-forest-50 rounded-3xl p-8 md:p-12 border border-sage-200">
            <p className="text-xl md:text-2xl text-forest-800 font-medium leading-relaxed">
              {locale === 'ar'
                ? '"نحن لا نبني مجرد نادي - نحن نبني جسراً بين الشرق والغرب، نجمع بين الأصالة السورية والمعايير العالمية"'
                : '"We\'re not just building a club - we\'re building a bridge between East and West, combining Syrian authenticity with world-class standards"'}
            </p>
            <p className="mt-4 text-sage-600 font-semibold">
              {locale === 'ar' ? '- المؤسسون' : '- The Founders'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
