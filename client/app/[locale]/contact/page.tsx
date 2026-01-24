import { getTranslations } from 'next-intl/server';
import { ContactForm } from '@/components/features/ContactForm';
import { ContactInfo } from '@/components/features/ContactInfo';
import { LocationMap } from '@/components/features/LocationMap';
import { SocialLinks } from '@/components/features/SocialLinks';
import { Metadata } from 'next';
import { MessageCircle, Sparkles } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  return {
    title: isArabic ? 'اتصل بنا | نادي العائلة الأمريكية حلب' : 'Contact Us | American Family Club Aleppo',
    description: isArabic
      ? 'تواصل مع نادي العائلة الأمريكية في حلب. احجز الآن، استفسر عن العضوية، أو تواصل معنا لأي استفسار. موقعنا في حلب، سوريا.'
      : 'Get in touch with American Family Club in Aleppo. Book now, inquire about membership, or contact us for any questions. Located in Aleppo, Syria.',
    keywords: isArabic
      ? ['اتصل بنا حلب', 'حجز نادي حلب', 'عنوان نادي العائلة الأمريكية', 'تواصل معنا سوريا']
      : ['contact Aleppo', 'book club Aleppo', 'American Family Club address', 'contact us Syria'],
    openGraph: {
      title: isArabic ? 'اتصل بنا - نادي العائلة الأمريكية' : 'Contact Us - American Family Club',
      description: isArabic ? 'تواصل معنا في حلب، سوريا' : 'Get in touch with us in Aleppo, Syria',
    },
  };
}

export default async function ContactPage() {
  const t = await getTranslations('contact');

  return (
    <main className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-cream-50">
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sage-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cream-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-sage-400/20 backdrop-blur-md border border-sage-400/30 rounded-full mb-8 shadow-xl">
              <MessageCircle className="w-5 h-5 text-sage-300" />
              <span className="text-sm font-bold text-sage-200 uppercase tracking-[0.2em]">
                {t('badge')}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cream-50 via-sage-200 to-cream-50 mb-6 leading-tight">
              {t('title')}
            </h1>

            {/* Decorative Line */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-sage-400" />
              <Sparkles className="w-6 h-6 text-sage-400" />
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-sage-400" />
            </div>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-cream-200/90 max-w-3xl mx-auto leading-relaxed font-light">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 20L60 26.7C120 33 240 47 360 50C480 53 600 43 720 40C840 37 960 43 1080 46.7C1200 50 1320 50 1380 50L1440 50V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V20Z" fill="#faf9f6"/>
          </svg>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
            {/* Contact Form - Takes 3 columns */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-forest-900 mb-3">
                  {t('form.title')}
                </h2>
                <p className="text-forest-700 text-lg leading-relaxed">
                  {t('form.description')}
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Sidebar - Takes 2 columns */}
            <div className="lg:col-span-2 space-y-8">
              <ContactInfo />
              <SocialLinks />
            </div>
          </div>

          {/* Map Section */}
          <LocationMap />
        </div>
      </section>
    </main>
  );
}
