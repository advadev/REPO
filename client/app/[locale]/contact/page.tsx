import { getTranslations } from 'next-intl/server';
import { ContactForm } from '@/components/features/ContactForm';
import { ContactInfo } from '@/components/features/ContactInfo';
import { LocationMap } from '@/components/features/LocationMap';
import { SocialLinks } from '@/components/features/SocialLinks';
import { Metadata } from 'next';
import { MessageCircle, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: "Get in touch with American Family Club. We'd love to hear from you.",
};

export default async function ContactPage() {
  const t = await getTranslations('contact');

  return (
    <main className="min-h-screen bg-cream-50">
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cream-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-400/20 backdrop-blur-sm border border-sage-400/30 rounded-full mb-6">
              <MessageCircle className="w-4 h-4 text-sage-300" />
              <span className="text-sm font-semibold text-sage-200 uppercase tracking-widest">
                {t('badge')}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-cream-50 mb-6">
              {t('title')}
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-cream-200 max-w-3xl mx-auto leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Wave SVG Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#faf9f6"/>
          </svg>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-100 border border-sage-300 rounded-full mb-4">
                  <Sparkles className="w-4 h-4 text-sage-600" />
                  <span className="text-sm font-semibold text-forest-800 uppercase tracking-wider">
                    {t('form.badge')}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-forest-900 mb-3">
                  {t('form.title')}
                </h2>
                <p className="text-forest-700 text-lg">
                  {t('form.description')}
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Info and Map */}
            <div className="space-y-8">
              <ContactInfo />
              <SocialLinks />
            </div>
          </div>

          {/* Full Width Map */}
          <LocationMap />
        </div>
      </section>
    </main>
  );
}
