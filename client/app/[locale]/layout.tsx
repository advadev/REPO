import { Metadata } from 'next';
import { Inter, Playfair_Display, Cairo } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { AuthProvider } from '@/lib/contexts/AuthContext';
import { ConditionalLayout } from '@/components/layout/ConditionalLayout';
import { FloatingActions } from '@/components/mobile/FloatingActions';
import { StructuredData } from '@/components/seo/StructuredData';
import { Toaster } from 'sonner';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const BASE_URL = 'https://www.americanfamilyclub.com';

// SEO Keywords - English
const keywordsEN = [
  // Brand
  'American Family Club',
  'AFC Aleppo',
  // Location - Primary
  'Aleppo club',
  'Aleppo family club',
  'clubs in Aleppo',
  'Aleppo Syria',
  // Location - Secondary
  'Syria club',
  'Syria family entertainment',
  'best club in Syria',
  // Facilities
  'padel courts Aleppo',
  'padel Syria',
  'restaurant Aleppo',
  'cafe Aleppo',
  'VIP hall Aleppo',
  'family restaurant Syria',
  // Activities
  'family entertainment Aleppo',
  'sports club Aleppo',
  'dining Aleppo',
  'events venue Aleppo',
  'private events Syria',
  // Descriptive
  'premium club Syria',
  'luxury club Aleppo',
  'family friendly Aleppo',
];

// SEO Keywords - Arabic
const keywordsAR = [
  // Brand
  'نادي العائلة الأمريكية',
  'النادي الأمريكي حلب',
  // Location - Primary
  'نادي حلب',
  'نادي عائلي حلب',
  'نوادي حلب',
  'حلب سوريا',
  // Location - Secondary
  'نادي سوريا',
  'ترفيه عائلي سوريا',
  'أفضل نادي في سوريا',
  // Facilities
  'ملاعب بادل حلب',
  'بادل سوريا',
  'مطعم حلب',
  'مقهى حلب',
  'قاعة VIP حلب',
  'مطعم عائلي سوريا',
  // Activities
  'ترفيه عائلي حلب',
  'نادي رياضي حلب',
  'مطاعم حلب',
  'قاعات أفراح حلب',
  'حفلات خاصة سوريا',
  // Descriptive
  'نادي فاخر سوريا',
  'نادي راقي حلب',
  'أماكن عائلية حلب',
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === 'ar';

  const title = isArabic
    ? 'نادي العائلة الأمريكية | أفضل نادي عائلي في حلب، سوريا'
    : 'American Family Club | Best Family Club in Aleppo, Syria';

  const description = isArabic
    ? 'نادي العائلة الأمريكية في حلب - أفضل نادي عائلي في سوريا. ملاعب بادل، مطاعم فاخرة، مقاهي، قاعات VIP، وفعاليات عائلية. احجز الآن!'
    : "American Family Club in Aleppo - Syria's premier family destination. Padel courts, fine dining restaurants, cafes, VIP halls, and family events. Book now!";

  return {
    title: {
      default: title,
      template: isArabic ? '%s | نادي العائلة الأمريكية' : '%s | American Family Club',
    },
    description,
    keywords: isArabic ? [...keywordsAR, ...keywordsEN] : [...keywordsEN, ...keywordsAR],
    authors: [{ name: isArabic ? 'نادي العائلة الأمريكية' : 'American Family Club' }],
    creator: 'American Family Club',
    publisher: 'American Family Club',
    icons: {
      icon: '/images/logo.jpg',
      shortcut: '/images/logo.jpg',
      apple: '/images/logo.jpg',
    },
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        'en': `${BASE_URL}/en`,
        'ar': `${BASE_URL}/ar`,
        'x-default': `${BASE_URL}/en`,
      },
    },
    openGraph: {
      type: 'website',
      locale: isArabic ? 'ar_SY' : 'en_US',
      alternateLocale: isArabic ? 'en_US' : 'ar_SY',
      url: `${BASE_URL}/${locale}`,
      siteName: isArabic ? 'نادي العائلة الأمريكية' : 'American Family Club',
      title,
      description,
      countryName: 'Syria',
      images: [
        {
          url: `${BASE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: isArabic ? 'نادي العائلة الأمريكية - حلب' : 'American Family Club - Aleppo',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/images/og-image.jpg`],
      creator: '@americanfamilyclub',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      // Add your verification codes here when you have them
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
    category: 'entertainment',
    classification: 'Family Entertainment, Sports Club, Restaurant',
    other: {
      // Geo targeting for Syria/Aleppo
      'geo.region': 'SY-HL',
      'geo.placename': 'Aleppo, Syria',
      'geo.position': '36.2021;37.1343',
      'ICBM': '36.2021, 37.1343',
      // Content language
      'content-language': isArabic ? 'ar-SY' : 'en',
      // Business info
      'business:contact_data:locality': 'Aleppo',
      'business:contact_data:region': 'Aleppo Governorate',
      'business:contact_data:country_name': 'Syria',
    },
  };
}

const locales = ['en', 'ar'];

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale)) {
    notFound();
  }

  // Get messages for the locale
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <StructuredData locale={locale} />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${cairo.variable} ${
          locale === 'ar' ? 'font-arabic' : 'font-sans'
        } antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <QueryProvider>
            <AuthProvider>
              <ConditionalLayout>{children}</ConditionalLayout>
              <FloatingActions />
              <Toaster position="top-right" richColors />
            </AuthProvider>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
