'use client';

import { motion } from 'framer-motion';
import { Target, Award, Users, TrendingUp, Heart, Sparkles } from 'lucide-react';

interface MissionValuesProps {
  locale: string;
}

export function MissionValues({ locale }: MissionValuesProps) {
  const mission = {
    title: {
      en: 'Our Mission',
      ar: 'مهمتنا',
    },
    description: {
      en: 'To rebuild Syria by bringing world-class American and Western standards to our homeland. We create spaces where families can experience premium quality, exceptional service, and a sense of community that rivals the best establishments worldwide.',
      ar: 'إعادة بناء سوريا من خلال جلب المعايير الأمريكية والغربية العالمية إلى وطننا. نخلق مساحات حيث يمكن للعائلات تجربة الجودة الممتازة والخدمة الاستثنائية والشعور بالمجتمع الذي ينافس أفضل المؤسسات في العالم.',
    },
  };

  const vision = {
    title: {
      en: 'Our Vision',
      ar: 'رؤيتنا',
    },
    description: {
      en: 'To prove that Syria can have world-class facilities and experiences. To inspire hope and show that with dedication and international standards, we can rebuild better than before.',
      ar: 'إثبات أن سوريا يمكن أن يكون لديها مرافق وتجارب عالمية المستوى. إلهام الأمل وإظهار أنه بالتفاني والمعايير الدولية، يمكننا إعادة البناء بشكل أفضل من ذي قبل.',
    },
  };

  const values = [
    {
      icon: Award,
      title: {
        en: 'Excellence',
        ar: 'التميز',
      },
      description: {
        en: 'We refuse to compromise. Every detail meets the standards we experienced in the West.',
        ar: 'نرفض التنازل. كل تفصيلة تلبي المعايير التي اختبرناها في الغرب.',
      },
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Users,
      title: {
        en: 'Community',
        ar: 'المجتمع',
      },
      description: {
        en: 'Building a space where Syrian families can reconnect, celebrate, and create memories together.',
        ar: 'بناء مساحة حيث يمكن للعائلات السورية إعادة الاتصال والاحتفال وخلق الذكريات معاً.',
      },
      color: 'from-sage-500 to-sage-600',
    },
    {
      icon: TrendingUp,
      title: {
        en: 'Innovation',
        ar: 'الابتكار',
      },
      description: {
        en: 'Combining Syrian warmth with Western systems - creating something new and exceptional.',
        ar: 'الجمع بين الدفء السوري والأنظمة الغربية - خلق شيء جديد واستثنائي.',
      },
      color: 'from-forest-500 to-forest-600',
    },
    {
      icon: Heart,
      title: {
        en: 'Authenticity',
        ar: 'الأصالة',
      },
      description: {
        en: 'Staying true to our Syrian roots while embracing the best practices from around the world.',
        ar: 'البقاء وفياً لجذورنا السورية مع تبني أفضل الممارسات من جميع أنحاء العالم.',
      },
      color: 'from-rose-500 to-rose-600',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-cream-50 to-sage-50">
      <div className="container mx-auto px-4">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-forest-400 to-sage-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 shadow-xl h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-forest-100 rounded-xl">
                  <Target className="w-7 h-7 text-forest-600" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-900">
                  {mission.title[locale as 'en' | 'ar']}
                </h2>
              </div>
              <p className="text-forest-700 leading-relaxed text-lg">
                {mission.description[locale as 'en' | 'ar']}
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-sage-400 to-forest-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 shadow-xl h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-sage-100 rounded-xl">
                  <Sparkles className="w-7 h-7 text-sage-600" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-900">
                  {vision.title[locale as 'en' | 'ar']}
                </h2>
              </div>
              <p className="text-forest-700 leading-relaxed text-lg">
                {vision.description[locale as 'en' | 'ar']}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-forest-100 text-forest-700 rounded-full text-sm font-semibold mb-4">
              <Heart className="w-4 h-4" />
              {locale === 'ar' ? 'قيمنا' : 'Our Values'}
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-forest-900 mb-4">
              {locale === 'ar'
                ? 'ما نؤمن به'
                : 'What We Stand For'}
            </h2>
            <p className="text-lg text-forest-600 max-w-2xl mx-auto">
              {locale === 'ar'
                ? 'القيم التي توجه كل قرار نتخذه وكل تجربة نخلقها'
                : 'The values that guide every decision we make and every experience we create'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${value.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500`} />
                <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                  <div className={`inline-flex p-3 bg-gradient-to-br ${value.color} rounded-xl mb-4 shadow-lg`}>
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-forest-900 mb-3">
                    {value.title[locale as 'en' | 'ar']}
                  </h3>
                  <p className="text-forest-600 leading-relaxed text-sm">
                    {value.description[locale as 'en' | 'ar']}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
