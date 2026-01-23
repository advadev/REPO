import { Metadata } from 'next';
import { Inter, Playfair_Display, Cairo } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { AuthProvider } from '@/lib/contexts/AuthContext';
import { ConditionalLayout } from '@/components/layout/ConditionalLayout';
import { FloatingActions } from '@/components/mobile/FloatingActions';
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

export const metadata: Metadata = {
  title: {
    default: 'American Family Club | Premium Heritage Club in Aleppo',
    template: '%s | American Family Club',
  },
  description:
    "Since 1876, American Family Club has been Aleppo's premier destination for families. Experience world-class facilities including padel courts, fine dining, and more.",
  keywords: [
    'aleppo club',
    'family club',
    'padel courts',
    'restaurant aleppo',
    'syria heritage',
    'american family club',
  ],
  authors: [{ name: 'American Family Club' }],
  icons: {
    icon: '/images/logo.jpg',
    shortcut: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ar_SY',
    url: 'https://www.americanfamilyclub.com',
    siteName: 'American Family Club',
    title: 'American Family Club | Premium Heritage Club in Aleppo',
    description:
      "Since 1876, American Family Club has been Aleppo's premier destination for families.",
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'American Family Club',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'American Family Club',
    description: 'Premium heritage club in Aleppo since 1876',
    images: ['/images/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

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
